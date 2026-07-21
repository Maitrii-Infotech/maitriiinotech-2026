import { redirect } from "next/navigation";

/** Old client-branded route — permanently redirected after rebrand. */
export default function GardenGenaiRedirect() {
  redirect("/product/leafsense");
}
