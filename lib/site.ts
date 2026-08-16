const raw = process.env.NEXT_PUBLIC_SITE_URL || "mohamedlaminkoroma.vercel.app"

// Ensure the URL always has a scheme and no trailing slash,
// regardless of how the env var was entered.
function normalize(url: string): string {
  const withScheme = /^https?:\/\//i.test(url) ? url : `https://${url}`
  return withScheme.replace(/\/+$/, "")
}

export const siteUrl = normalize(raw)
