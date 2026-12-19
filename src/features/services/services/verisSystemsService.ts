import { supabase } from "@/lib/supabase/config";

const fields = "title, link, pictures, description";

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