import * as React from "react";

export interface BrandIconProps {
  size?: number;
  className?: string;
}

const inlineSvgStyle: React.CSSProperties = {
  display: "inline",
  verticalAlign: "middle",
};

export function InstagramIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth={1.8}
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth={1.8}
      />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function ThreadsIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
    </svg>
  );
}

export function TikTokIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 4v9.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.5 2 4 4.5 4"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function XIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function GitHubIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 1.8 5.4 2.1 5.4 2.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 8.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        width="4"
        height="12"
        x="2"
        y="9"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="4"
        cy="4"
        r="2"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SocialBrandIcon({
  platform,
  url,
  size = 20,
  className,
  accent = false,
}: {
  platform: string;
  url?: string;
  size?: number;
  className?: string;
  accent?: boolean;
}) {
  const key = `${platform} ${url ?? ""}`.toLowerCase();

  if (key.includes("instagram")) {
    return (
      <InstagramIcon
        size={size}
        className={
          className ??
          (accent
            ? "text-[#9A4C68] group-hover:text-[#7D3750] transition-colors"
            : undefined)
        }
      />
    );
  }
  if (key.includes("threads")) {
    return <ThreadsIcon size={size} className={className} />;
  }
  if (key.includes("tiktok")) {
    return <TikTokIcon size={size} className={className} />;
  }
  if (
    platform.trim().toLowerCase() === "x" ||
    key.includes("twitter") ||
    key.includes("x.com/")
  ) {
    return <XIcon size={size} className={className} />;
  }
  if (key.includes("github")) {
    return <GitHubIcon size={size} className={className} />;
  }
  if (key.includes("linkedin")) {
    return <LinkedInIcon size={size} className={className} />;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LaravelIcon({ size = 21, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22.77 7.12a.45.45 0 0 0-.23-.39l-3.93-2.27a.46.46 0 0 0-.45 0l-3.93 2.27a.45.45 0 0 0-.23.39v4.29l-3.03 1.75V4.86a.45.45 0 0 0-.23-.39L6.81 2.2a.46.46 0 0 0-.45 0L2.43 4.47a.45.45 0 0 0-.23.39v9.06c0 .16.09.31.23.39l7.86 4.54c.14.08.31.08.45 0l7.86-4.54a.45.45 0 0 0 .23-.39v-4.29l3.71-2.14a.45.45 0 0 0 .23-.37Zm-4.38-1.74 3.03 1.75-3.03 1.75-3.03-1.75 3.03-1.75ZM6.59 3.11l3.03 1.75-3.03 1.75-3.03-1.75 3.03-1.75ZM3.1 5.64l3.04 1.75v7.5L3.1 13.14V5.64Zm3.94 9.77V7.91l3.03-1.75v7.5l-3.03 1.75Zm3.48 2.53-3.03-1.75 3.03-1.75 3.03 1.75-3.03 1.75Zm3.48-2.53-3.03-1.75 3.03-1.75v3.5Zm.9-4.02V7.91l3.04 1.75v3.5l-3.04-1.77Zm3.94 1.77v-3.5l3.03-1.75v3.5l-3.03 1.75Z"
        fill="#FF2D20"
      />
    </svg>
  );
}

export function NextJsIcon({ size = 21, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.5" fill="#09090B" />
      <path
        d="M8.5 16.5V7.5L17.4 18.8"
        stroke="#FFFFFF"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 7.5V13.2"
        stroke="#FFFFFF"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PostgreSqlIcon({ size = 21, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16.9 4.1c-1.4-.6-2.9-.7-4.3-.4-.9-.5-2.1-.7-3.4-.5-2.7.5-4.7 2.8-4.7 5.8 0 2.5 1.3 4.9 3.1 6.3.7.5 1.6.7 2.5.4v2.9c0 1.4 1.1 2.4 2.5 2.4 1.2 0 2.2-.8 2.4-2l.4-2.5c1.6-.4 2.9-1.5 3.5-3.1.9-2.2 1-4.8.4-6.9-.4-1.2-1.2-2-2.4-2.4Z"
        fill="#336791"
      />
      <circle cx="10.2" cy="9.2" r="1.05" fill="#FFFFFF" />
      <path
        d="M13.3 12.2c.6 1.5.5 3.6.2 5.4-.1.7-.5 1.1-1.1 1.1-.6 0-.9-.4-.9-1.1v-3.8"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16.4 6.8c1 .7 1.5 2.2 1.2 4-.2 1.2-.8 2.2-1.6 2.8"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DockerIcon({ size = 21, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <rect x="4.5" y="9.8" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <rect x="7.6" y="9.8" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <rect x="10.7" y="9.8" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <rect x="13.8" y="9.8" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <rect x="7.6" y="6.9" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <rect x="10.7" y="6.9" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <rect x="10.7" y="4" width="2.5" height="2.3" rx="0.35" fill="#2496ED" />
      <path
        d="M21.8 11.9c-.6-.4-1.9-.5-2.9-.3-.2-1-.9-1.8-1.6-2.2l-.3-.2-.2.3c-.4.6-.5 1.7-.3 2.5-.5.3-1.4.6-2.6.6H2.4l-.1.4c-.2 1.3 0 2.7.7 3.9 1 1.7 2.8 2.6 5.4 2.6 4.8 0 8.5-2.1 10.3-6.2.7 0 2.3 0 3.1-1.1l.2-.2-.2-.1Z"
        fill="#2496ED"
      />
    </svg>
  );
}

export function ClaudeIcon({ size = 21, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5v19M2.5 12h19M5.28 5.28l13.44 13.44M18.72 5.28 5.28 18.72M8.36 3.22l7.28 17.56M20.78 8.36 3.22 15.64M15.64 3.22 8.36 20.78M3.22 8.36l17.56 7.28"
        stroke="#D97757"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GitHubSolidIcon({ size = 21, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#09090B"
      style={inlineSvgStyle}
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.374 6.839 9.73.5.095.682-.222.682-.493 0-.243-.009-.888-.014-1.743-2.782.619-3.369-1.375-3.369-1.375-.454-1.184-1.11-1.5-1.11-1.5-.908-.636.069-.623.069-.623 1.003.073 1.531 1.057 1.531 1.057.892 1.568 2.341 1.115 2.91.853.092-.663.35-1.116.636-1.372-2.22-.26-4.555-1.139-4.555-5.068 0-1.12.389-2.035 1.029-2.752-.103-.26-.446-1.304.098-2.718 0 0 .84-.276 2.75 1.052A9.35 9.35 0 0 1 12 6.953a9.35 9.35 0 0 1 2.504.345c1.909-1.328 2.747-1.052 2.747-1.052.546 1.414.202 2.458.1 2.718.64.717 1.028 1.632 1.028 2.752 0 3.939-2.339 4.805-4.566 5.059.359.318.678.944.678 1.903 0 1.373-.012 2.481-.012 2.818 0 .274.18.594.688.492C19.138 20.623 22 16.782 22 12.253 22 6.59 17.523 2 12 2Z"
      />
    </svg>
  );
}

export function TechStackIcon({
  name,
  size = 21,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const key = name.toLowerCase();

  if (key.includes("laravel")) {
    return <LaravelIcon size={size} className={className} />;
  }
  if (key.includes("next")) {
    return <NextJsIcon size={size} className={className} />;
  }
  if (key.includes("postgres")) {
    return <PostgreSqlIcon size={size} className={className} />;
  }
  if (key.includes("docker") || key.includes("nginx")) {
    return <DockerIcon size={size} className={className} />;
  }
  if (key.includes("claude") || key.includes("ai") || key.includes("agent")) {
    return <ClaudeIcon size={size} className={className} />;
  }
  if (key.includes("github") || key.includes("git")) {
    return <GitHubSolidIcon size={size} className={className} />;
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-1 font-mono text-[10px] font-semibold text-zinc-700 ${className ?? ""}`}
      style={{ height: size }}
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}
