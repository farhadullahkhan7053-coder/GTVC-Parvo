import { handleUpload } from "@vercel/blob/client";
import { requireAdmin } from "@/lib/auth";
import { handleError,fail } from "@/lib/api";

const types = {jpg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",pdf:"application/pdf",mp4:"video/mp4",webm:"video/webm"};
export async function POST(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return fail("Connect the Vercel Blob store first.",503);
  try {
    const body = await request.json();
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const user = await requireAdmin();
        const match = /^gtvc-media\/(gallery|images|files)\/[a-f0-9-]{36}\.(jpg|png|webp|gif|pdf|mp4|webm)$/.exec(pathname);
        if (!match) throw new Error("Invalid media pathname.");
        const [,folder,extension] = match;
        const type = types[extension];
        if (folder==="gallery" && extension==="pdf" || folder!=="gallery" && type.startsWith("video/") || folder==="images" && extension==="pdf") throw new Error("File type is not allowed in this section.");
        return {allowedContentTypes:[type],maximumSizeInBytes:type.startsWith("video/")?50*1024*1024:4*1024*1024,addRandomSuffix:false,tokenPayload:String(user.id)};
      },
      onUploadCompleted: async () => { /* Admin explicitly publishes the uploaded media in a separate authenticated request. */ }
    });
    return Response.json(result);
  } catch(error) {
    return handleError(error);
  }
}
