import { ogAlt, ogSize, renderOgImage } from "@/lib/site";

export const alt = ogAlt("en");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("en");
}
