import { buildLlmsTxt, isPlatformHost, llmsResponse } from "@/lib/llms-txt";

/** Rebuilt hourly so plan price changes and new pages show up without a redeploy. */
export const revalidate = 3600;

export async function GET() {
  if (!(await isPlatformHost())) return new Response("Not found", { status: 404 });
  return llmsResponse(await buildLlmsTxt(false));
}
