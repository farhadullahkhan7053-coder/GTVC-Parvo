import path from "path";
import { stat } from "fs/promises";
import { createReadStream } from "fs";
import { Readable } from "stream";
import { mediaDirectory, mediaTypes } from "@/lib/upload";

export const runtime="nodejs";
export async function GET(request,{params}) {
  const {name}=await params;
  if(!/^[a-f0-9-]{36}\.(jpg|png|gif|webp|pdf|mp4|webm)$/.test(name)) return new Response(null,{status:404});
  const file=path.join(mediaDirectory(),name);
  let info;
  try {info=await stat(file);if(!info.isFile())throw Error();} catch {return new Response(null,{status:404});}
  const size=info.size;
  const headers={"Content-Type":mediaTypes[name.split(".").pop()],"Accept-Ranges":"bytes","X-Content-Type-Options":"nosniff","Cache-Control":"public, max-age=3600"};
  const range=request.headers.get("range");
  let start=0,end=size-1,status=200;
  if(range) {
    const m=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(!m||(!m[1]&&!m[2])) return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
    if(!m[1]) start=Math.max(0,size-Number(m[2]));
    else {start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}
    if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=size) return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
    status=206;headers["Content-Range"]=`bytes ${start}-${end}/${size}`;
  }
  headers["Content-Length"]=String(end-start+1);
  return new Response(Readable.toWeb(createReadStream(file,{start,end})),{status,headers});
}
