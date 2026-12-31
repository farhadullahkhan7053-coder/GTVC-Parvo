import { ok, handleError, fail } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { saveUpload } from "@/lib/upload";

export async function GET() {
  try {
    await requireAdmin();
    return ok({mode:process.env.BLOB_READ_WRITE_TOKEN?"blob":process.env.VERCEL?"unconfigured":"filesystem"});
  } catch(error) { return handleError(error); }
}

export async function POST(request) {
  try {
    await requireAdmin();
    if (process.env.VERCEL) return fail("Use the configured Vercel Blob storage for uploads.",503);
    const form = await request.formData();
    const file = form.get("file");
    const folder = form.get("folder") || "general";
    return ok({ path: await saveUpload(file, folder) }, 201);
  } catch (error) {
    return handleError(error);
  }
}

