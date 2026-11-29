import { ogSize, renderOgImage } from "@/lib/og";
import { pages } from "@/lib/site";

export const alt = pages.terms.h1;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(pages.terms.h1, pages.terms.socialImageText);
}
