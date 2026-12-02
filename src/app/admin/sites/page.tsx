import { redirect } from "next/navigation";
import { SITES_HOME_HREF } from "@/lib/sites-tabs";

/** Sites always opens on the Business Website. */
export default function AdminSitesIndex() {
  redirect(SITES_HOME_HREF);
}
