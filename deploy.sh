#!/bin/bash
# =============================================================================
# deploy.sh — Production Zero-Downtime Deployment Script
# Eddo Gustian Hub (Next.js 16 + Prisma 7 + Shared Postgres + Traefik)
# =============================================================================

set -euo pipefail

COMPOSE_FILE="docker-compose.prod.yml"

if [ ! -f .env ]; then
    echo "ERROR: .env file not found in $(pwd). Copy .env.production.example or sync ENV_PRODUCTION first."
    exit 1
fi

set -a
# shellcheck disable=SC1091
. ./.env
set +a

export APP_NAME="${APP_NAME:-eddogustian}"
export APP_DOMAIN="${APP_DOMAIN:-eddogustian.kanandigital.com}"
export CI_REGISTRY_IMAGE="${CI_REGISTRY_IMAGE:-kanandigital/eddogustian}"
export APP_IMAGE_TAG="${APP_IMAGE_TAG:-${CI_COMMIT_SHORT_SHA:-prod}}"

APP_SERVICE="app"
APP_CONTAINER="${APP_NAME}_app"
TIMESTAMP="$(date +"%Y%m%d_%H%M%S")"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

log()     { echo -e "${CYAN}[$(date '+%H:%M:%S')]${NC} $*"; }
success() { echo -e "${GREEN}✓ $*${NC}"; }
warn()    { echo -e "${YELLOW}⚠ $*${NC}"; }
error()   { echo -e "${RED}✗ $*${NC}"; }
section() { echo -e "\n${BOLD}${CYAN}══ $* ══${NC}"; }

echo ""
echo -e "${BOLD}🚀 ${APP_NAME} — Production Deployment${NC}"
echo -e "   Timestamp: ${TIMESTAMP}"
echo -e "   Target Tag: ${APP_IMAGE_TAG}"
echo -e "   Domain: https://${APP_DOMAIN}"
echo ""

# 1. Authenticate with GitLab Container Registry if Deploy Token provided
if [ -n "${DEPLOY_REGISTRY_USER:-}" ] && [ -n "${DEPLOY_REGISTRY_PASSWORD:-}" ]; then
    section "Authenticating with Container Registry"
    echo "$DEPLOY_REGISTRY_PASSWORD" | docker login -u "$DEPLOY_REGISTRY_USER" --password-stdin "${CI_REGISTRY:-registry.gitlab.com}"
    success "Docker login successful"
fi

# 2. Verify shared infrastructure prerequisites ("web" network & "postgres" container)
section "Verifying Shared VPS Infrastructure"
if ! docker network inspect web >/dev/null 2>&1; then
    error "External Docker network 'web' not found. Start /project/server-infrastructure/proxy first."
    exit 1
fi
if ! docker ps --format '{{.Names}}' | grep -q '^postgres$'; then
    warn "Shared 'postgres' container not detected locally by name 'postgres'. Proceeding using DATABASE_URL."
else
    success "Shared 'postgres' container & 'web' network ready"
fi

# 3. Pull latest application image
section "Pulling Latest Application Image"
docker compose -f "$COMPOSE_FILE" pull "$APP_SERVICE"
success "Image pulled: ${CI_REGISTRY_IMAGE}:${APP_IMAGE_TAG}"

# 4. Run Prisma database migrations before switching traffic
section "Running Database Migrations"
docker compose -f "$COMPOSE_FILE" run --rm --no-deps "$APP_SERVICE" npx prisma migrate deploy
success "Database schema up to date"

# 5. Seamless rolling container update
section "Deploying Application Container"
docker compose -f "$COMPOSE_FILE" up -d --no-deps --remove-orphans "$APP_SERVICE"
success "Container recreated"

# 6. Await Container Readiness (Healthcheck)
section "Waiting for Application Health"
MAX_WAIT=60
WAITED=0
log "Checking health of ${APP_CONTAINER}..."
until docker compose -f "$COMPOSE_FILE" exec -T "$APP_SERVICE" wget -qO- http://127.0.0.1:3000/api/health 2>/dev/null | grep -q '"status":"ok"'; do
    sleep 3
    WAITED=$((WAITED + 3))
    if [ "$WAITED" -ge "$MAX_WAIT" ]; then
        error "Container failed healthcheck within ${MAX_WAIT} seconds"
        docker compose -f "$COMPOSE_FILE" logs --tail 40 "$APP_SERVICE" || true
        exit 1
    fi
    log "Healthcheck pending... (${WAITED}s / ${MAX_WAIT}s)"
done
success "Application container is healthy and responding"

# 7. Cleanup stale Docker images older than 7 days
section "Cleaning Up Stale Docker Images"
docker image prune -af --filter "until=168h" 2>/dev/null || true
success "Unused images older than 7 days cleaned"

echo ""
echo -e "${GREEN}${BOLD}✅ Deployment Completed Successfully: https://${APP_DOMAIN}${NC}"
echo ""
