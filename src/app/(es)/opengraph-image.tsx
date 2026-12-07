import { ogAlt, ogSize, renderOgImage } from "@/lib/site";

export const alt = ogAlt("es");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("es");
}
