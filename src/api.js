const apiBaseUrl = (
  import.meta.env.VITE_API_URL || "https://raksha-backend-sigma.vercel.app"
).replace(/\/+$/, "");

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${apiBaseUrl}${normalizedPath}`;
}
