// Paylaşım görseli. Vercel'de dinamik /api/og yolu kullanılır; GitHub Pages'in statik
// derlemesinde (GITHUB_PAGES=true) sunucu yolu olmadığı için public/og-image.png verilir.
const STATIK_GORSEL = "https://hypothermia15.github.io/neurodiversity/og-image.png";

export function ogImage(route: string, title = "", description = ""): string {
  const host = process.env.NEXT_PUBLIC_VERCEL_URL;
  if (process.env.GITHUB_PAGES === "true" || !host) return STATIK_GORSEL;
  const q = title ? `?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}` : "";
  return `https://${host}/api/og/${route}${q}`;
}
