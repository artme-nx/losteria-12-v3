// GitHub Pages serves this site at /losteria-12-v3/. next/image does not
// reliably prefix the basePath onto local <Image> `src` values in a static
// export (a known Next.js + basePath + unoptimized:true gap), so local
// images are rendered as plain <img> tags with this manual prefix instead.
export const basePath =
  process.env.NODE_ENV === "production" ? "/losteria-12-v3" : "";

export function assetPath(path: string) {
  return `${basePath}${path}`;
}
