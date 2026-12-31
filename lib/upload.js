import path from "path";
import { mkdir, writeFile } from "fs/promises";
import { randomUUID } from "crypto";

export const mediaDirectory = () => path.resolve(process.env.MEDIA_DIRECTORY || path.join(process.cwd(), "media-storage"));
export const mediaTypes = {"jpg":"image/jpeg","png":"image/png","webp":"image/webp","gif":"image/gif","pdf":"application/pdf","mp4":"video/mp4","webm":"video/webm"};
function invalid(message,status=400) { return Object.assign(new Error(message),{status}); }
function matches(bytes,ext) {
  if(ext==="jpg") return bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
  if(ext==="png") return bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  if(ext==="webp") return bytes.toString("ascii",0,4)==="RIFF"&&bytes.toString("ascii",8,12)==="WEBP";
  if(ext==="gif") return ["GIF87a","GIF89a"].includes(bytes.toString("ascii",0,6));
  if(ext==="pdf") return bytes.toString("ascii",0,5)==="%PDF-";
  if(ext==="mp4") return bytes.toString("ascii",4,8)==="ftyp";
  if(ext==="webm") return bytes.subarray(0,4).equals(Buffer.from([26,69,223,163]));
  return false;
}
export async function saveUpload(file,folder="general") {
  if(!file || typeof file.arrayBuffer!=="function" || !file.size) throw invalid("Choose a file first.");
  const ext=Object.keys(mediaTypes).find(key=>mediaTypes[key]===file.type);
  if(!ext || (mediaTypes[ext].startsWith("video/")&&folder!=="gallery")) throw invalid("Please select a supported image, PDF or gallery video.");
  if(folder==="gallery"&&ext==="pdf") throw invalid("Gallery accepts photos and videos only.");
  const max=mediaTypes[ext].startsWith("video/")?50*1024*1024:4*1024*1024;
  if(file.size>max) throw invalid("File is too large: photos/documents 4 MB, videos 50 MB.",413);
  const bytes=Buffer.from(await file.arrayBuffer());
  if(!matches(bytes,ext)) throw invalid("File contents do not match the selected media type.");
  const name=randomUUID()+"."+ext;
  await mkdir(mediaDirectory(),{recursive:true});
  await writeFile(path.join(mediaDirectory(),name),bytes,{flag:"wx"});
  return "/api/media/"+name;
}
