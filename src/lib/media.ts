const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");

if (!supabaseUrl) {
  throw new Error("Set NEXT_PUBLIC_SUPABASE_URL to load site images from Supabase Storage.");
}

const publicMediaBase = `${supabaseUrl}/storage/v1/object/public/make-626492fc-lt-minds-media/site`;

export const SITE_IMAGES = {
  room: `${publicMediaBase}/room.png`,
  lisa: `${publicMediaBase}/lisa.png`,
  leaves: `${publicMediaBase}/leaves.png`,
} as const;
