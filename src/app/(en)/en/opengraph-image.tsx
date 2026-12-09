import { getProfile } from "@/data/profile";
import { ogImage, ogSize } from "@/views/OgImage";

export const alt = getProfile("en").name;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage("en");
}
