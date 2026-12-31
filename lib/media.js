export function isVideo(url="") {
  return /\.(mp4|webm|mov)(?:[?#]|$)/i.test(url || "");
}
