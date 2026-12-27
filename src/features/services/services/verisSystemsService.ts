import { SITE_LINKS } from "@/features/shared";
import { supabase } from "@/lib/supabase/config";
import { serviceUrl } from "../utils/serviceUrls";

const fields = "title, link, pictures, description";

export function systemWebsite(link: string | null) {
  const url = serviceUrl(link);
  if (url?.replace(/\/$/, "") === "https://coral-ussc-bay.vercel.app") {
    return SITE_LINKS.usscConnect;
  }
  return url;
}

export async function fetchFeaturedPlatform() {
  return supabase
    .from("veris_systems")
    .select(fields)
    .eq("is_feature", true)
    .limit(1);
}

export async function fetchEcosystemCards() {
  return supabase
    .from("veris_systems")
    .select(fields)
    .eq("is_feature", false)
    .order("created_at", { ascending: false });
}
