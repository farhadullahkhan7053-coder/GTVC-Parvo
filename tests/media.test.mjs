import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { saveUpload } from "../lib/upload.js";
import { isVideo } from "../lib/media.js";
test("media uploads generate safe names, retain original bytes, and reject spoofed types", async () => {
  const directory=await mkdtemp(path.join(tmpdir(),"gtvc-media-"));
  process.env.MEDIA_DIRECTORY=directory;
  try {
    const bytes=await readFile(new URL("../public/campus/entrance.jpg",import.meta.url));
    const url=await saveUpload(new File([bytes],"fake.html",{type:"image/jpeg"}),"gallery");
    assert.match(url,/^\/api\/media\/[a-f0-9-]{36}\.jpg$/);
    assert.deepEqual(await readFile(path.join(directory,path.basename(url))),bytes);
    await assert.rejects(saveUpload(new File(["<html>"],"photo.jpg",{type:"image/jpeg"}),"gallery"),/contents/);
    const video=Buffer.concat([Buffer.from([0,0,0,20]),Buffer.from("ftypisom"),Buffer.alloc(8)]);
    const videoUrl=await saveUpload(new File([video],"sample.mp4",{type:"video/mp4"}),"gallery");
    assert.equal(isVideo(videoUrl),true);
    await assert.rejects(saveUpload(new File([video],"sample.mp4",{type:"video/mp4"}),"files"),/supported/);
  } finally { await rm(directory,{recursive:true,force:true});delete process.env.MEDIA_DIRECTORY; }
});
