import "server-only";
import { cookies } from "next/headers";

// Two visual skins share every component; a skin only swaps tokens and
// surface treatments in app/globals.css.
//   kit     – the Pai Dogs Figma kit: white, minimal (default)
//   tactile – warm paper, raised cards, physical keys (from the Verifast
//             task-list "Skeuomorphic" re-skin)
// Switch with ?skin=tactile or ?skin=kit on any URL (stored in a cookie).
export const SKINS = ["kit", "tactile"] as const;
export type Skin = (typeof SKINS)[number];

export async function getSkin(): Promise<Skin> {
  const v = (await cookies()).get("skin")?.value;
  return SKINS.includes(v as Skin) ? (v as Skin) : "kit";
}
