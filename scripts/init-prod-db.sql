-- =============================================================================
-- Provision dedicated database & user inside the shared VPS "postgres" server
-- Run once on VPS:
--   docker exec -i postgres psql -U postgres < scripts/init-prod-db.sql
-- (Ganti password sebelum menjalankan!)
-- =============================================================================

CREATE USER eddogustian_user WITH PASSWORD 'GANTI_PASSWORD_KUAT';
CREATE DATABASE eddogustian_prod OWNER eddogustian_user;
GRANT ALL PRIVILEGES ON DATABASE eddogustian_prod TO eddogustian_user;
