/** Wide banners show only a slice of each photo, so say which slice keeps the subject in frame. */
const focusByImage: Record<string, string> = {
  "/images/campaign/campaign-street.webp": "50% 0%",
  "/images/campaign/hero-track.webp": "50% 0%",
};

export function bannerFocus(image: string) {
  return focusByImage[image] ?? "50% 25%";
}
