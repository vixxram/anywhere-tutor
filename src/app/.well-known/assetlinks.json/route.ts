import { connection } from "next/server";
import { getSetting } from "@/lib/settings";

// Tells Android that the Google Play app and this website belong together.
export async function GET() {
  await connection();
  const name = getSetting("play_package"), prints = getSetting("play_prints");
  if (!name || !prints) return Response.json([]);
  return Response.json([{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: name, sha256_cert_fingerprints: prints.split("\n") } }]);
}
