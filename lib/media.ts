const mediaMode = process.env.NEXT_PUBLIC_MEDIA_SOURCE || "local";
const onlineBase = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "").replace(/\/$/, "");

function mediaUrl(kind: "videos" | "posters" | "captions", filename?: string) {
  if (!filename) return undefined;
  if (mediaMode === "online") {
    if (!onlineBase) return undefined;
    return `${onlineBase}/${kind}/${filename}`;
  }
  const folder = kind === "captions" ? "captions" : kind;
  return `/media/local/${folder}/${filename}`;
}

export function getProjectMedia(project: { videoFile?: string; posterFile?: string; captionsFile?: string }) {
  return {
    video: mediaUrl("videos", project.videoFile),
    poster: mediaUrl("posters", project.posterFile),
    captions: mediaUrl("captions", project.captionsFile),
  };
}
