"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src?: string; poster?: string; captions?: string; title: string };
const speeds = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export default function VideoPlayer({ src, poster, captions, title }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const retryTimeRef = useRef(0);
  const [speed, setSpeed] = useState(1);
  const [ccOn, setCcOn] = useState(false);
  const [loading, setLoading] = useState(Boolean(src));
  const [error, setError] = useState("");
  const [duration, setDuration] = useState(0);
  const [buffering, setBuffering] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    setLoading(Boolean(src));
    setBuffering(false);
    setError("");
    setDuration(0);
    setSpeed(1);
    setCcOn(false);
    retryTimeRef.current = 0;
    video.playbackRate = 1;
    Array.from(video.textTracks).forEach((track) => { track.mode = "hidden"; });
  }, [src, captions]);

  function changeSpeed(value: number) {
    if (videoRef.current) videoRef.current.playbackRate = value;
    setSpeed(value);
  }

  function toggleCaptions() {
    const video = videoRef.current;
    if (!video || !captions) return;
    const next = !ccOn;
    Array.from(video.textTracks).forEach((track) => { track.mode = next ? "showing" : "hidden"; });
    setCcOn(next);
  }

  function handleVideoError() {
    const code = videoRef.current?.error?.code;
    const messages: Record<number, string> = {
      1: "The browser cancelled video loading. Press Try again to continue.",
      2: "The connection to the video host was interrupted. Check your network and whether the media server supports byte-range requests (HTTP 206).",
      3: "The file was reached, but its codec could not be decoded. Export as MP4 with H.264 video and AAC audio.",
      4: "The browser cannot access this video URL. Check the filename, public folder and media URL.",
    };
    setLoading(false);
    setBuffering(false);
    setError(messages[code || 0] || "The video could not be played. Check the file and try again.");
  }

  function retryPlayback() {
    const video = videoRef.current;
    if (!video) return;
    retryTimeRef.current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    setError("");
    setLoading(true);
    setBuffering(false);
    video.load();
  }

  const formatTime = (value: number) => {
    if (!Number.isFinite(value)) return "00:00";
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const seconds = Math.floor(value % 60);
    return hours > 0
      ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  if (!src) {
    return <div className="video-player"><div className="video-missing"><span className="missing-play">▶</span><strong>Video not added yet</strong><p>Add the MP4 file for {title} to the configured media folder.</p></div></div>;
  }

  return (
    <div className="video-player video-player-native">
      <video
        ref={videoRef}
        className="video-element"
        controls
        playsInline
        preload="auto"
        poster={poster}
        aria-label={`${title} video`}
        onLoadStart={() => { setLoading(true); setError(""); }}
        onLoadedMetadata={(event) => {
          setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0);
          if (retryTimeRef.current > 0) {
            const target = Math.min(retryTimeRef.current, Math.max(0, event.currentTarget.duration - 1));
            event.currentTarget.currentTime = target;
            retryTimeRef.current = 0;
          }
        }}
        onCanPlay={() => { setLoading(false); setBuffering(false); setError(""); }}
        onPlaying={() => { setLoading(false); setBuffering(false); }}
        onWaiting={() => { setBuffering(true); }}
        onStalled={() => { setBuffering(true); }}
        onProgress={() => { if (videoRef.current?.readyState && videoRef.current.readyState >= 3) setBuffering(false); }}
        onError={handleVideoError}
      >
        <source src={src} type="video/mp4" />
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
        Your browser does not support HTML video playback.
      </video>
      {(loading || buffering) && !error && <div className="video-status" role="status">{buffering ? "Buffering video…" : "Loading video…"}</div>}
      {error && <div className="video-error" role="alert"><strong>Playback interrupted</strong><p>{error}</p><p className="video-error-url">Video source: {src}</p><button type="button" onClick={retryPlayback}>Try again from this point</button></div>}
      <div className="video-extra-controls">
        {captions ? <button type="button" className={ccOn ? "control-active" : ""} onClick={toggleCaptions} aria-pressed={ccOn}>CC {ccOn ? "On" : "Off"}</button> : <span className="video-no-captions">No captions added</span>}
        <label className="speed-label">Playback speed<select aria-label="Playback speed" value={speed} onChange={(event) => changeSpeed(Number(event.target.value))}>{speeds.map((item) => <option key={item} value={item}>{item === 1 ? "Normal" : `${item}×`}</option>)}</select></label>
        {duration > 0 && <span className="video-duration">Duration: {formatTime(duration)}</span>}
      </div>
    </div>
  );
}
