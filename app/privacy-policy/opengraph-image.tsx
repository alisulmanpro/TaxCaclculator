import { ogSize, renderOgImage } from "@/lib/og";
import { pages } from "@/lib/site";

export const alt = pages.privacy.h1;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(pages.privacy.h1, pages.privacy.socialImageText);
}
