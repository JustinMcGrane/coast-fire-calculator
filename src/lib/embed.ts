export const PUBLIC_SITE_URL = "https://www.getcoastfire.com";
export const EMBED_CALCULATOR_PATH = "/embed/coast-fire-calculator";
export const DEFAULT_EMBED_HEIGHT = 1200;
export const MIN_EMBED_HEIGHT = 640;
export const MAX_EMBED_HEIGHT = 1600;

export type EmbedTheme = "dark" | "light";

export function parseEmbedTheme(value: string | string[] | undefined): EmbedTheme {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "light" ? "light" : "dark";
}

export function parseEmbedHeight(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^\d+$/.test(raw.trim())) return DEFAULT_EMBED_HEIGHT;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return DEFAULT_EMBED_HEIGHT;
  return Math.min(MAX_EMBED_HEIGHT, Math.max(MIN_EMBED_HEIGHT, parsed));
}

export function buildEmbedSrc(theme: EmbedTheme): string {
  const url = new URL(EMBED_CALCULATOR_PATH, PUBLIC_SITE_URL);
  if (theme === "light") url.searchParams.set("theme", "light");
  return url.toString();
}

export function buildEmbedSnippet(theme: EmbedTheme, height: number): string {
  const src = buildEmbedSrc(theme);
  return [
    `<iframe src="${src}" title="Coast FIRE Calculator" width="100%" height="${height}" style="border:0;max-width:1040px;" loading="lazy"></iframe>`,
    `<p><a href="${PUBLIC_SITE_URL}/" target="_blank" rel="noopener">Powered by Coast — Free Coast FIRE Calculator</a></p>`,
  ].join("\n");
}
