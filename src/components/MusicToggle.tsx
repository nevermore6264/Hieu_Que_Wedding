"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

type YTClip = {
  videoId: string;
  startSeconds: number;
  endSeconds: number;
};

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (clip: YTClip) => void;
  getPlayerState: () => number;
};

function youtubeClip(song: (typeof wedding.playlist)[number]): YTClip {
  return {
    videoId: song.youtube,
    startSeconds: song.start,
    endSeconds: song.end,
  };
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          width?: string;
          height?: string;
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        },
      ) => YTPlayer;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function MusicToggle() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const userPaused = useRef(false);
  const wantPlay = useRef(false);
  const indexRef = useRef(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let skips = 0;

    const isLive = () => {
      const player = playerRef.current;
      const state = window.YT?.PlayerState;
      if (!player || typeof player.getPlayerState !== "function" || !state) return false;
      try {
        const current = player.getPlayerState();
        return current === state.PLAYING || current === state.BUFFERING;
      } catch {
        return false;
      }
    };

    const playCurrent = () => {
      const player = playerRef.current;
      if (!readyRef.current || !player || typeof player.playVideo !== "function" || userPaused.current || isLive()) return;
      try {
        player.playVideo();
      } catch {
        setPlaying(false);
      }
    };

    const replay = (fromError = false) => {
      if (fromError) skips += 1;
      else skips = 0;
      if (fromError && skips > 1) {
        setPlaying(false);
        return;
      }
      if (userPaused.current) return;
      const player = playerRef.current;
      const song = wedding.playlist[indexRef.current];
      if (!player || !song || typeof player.loadVideoById !== "function") return;
      try {
        player.loadVideoById(youtubeClip(song));
      } catch {
        setPlaying(false);
      }
    };

    const mount = () => {
      if (cancelled || playerRef.current || !hostRef.current || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        width: "1",
        height: "1",
        videoId: wedding.playlist[0].youtube,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          playsinline: 1,
          start: wedding.playlist[0].start,
          end: wedding.playlist[0].end,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            const player = event.target;
            playerRef.current = player;
            readyRef.current = typeof player.playVideo === "function";
            if (!readyRef.current || !wantPlay.current || userPaused.current) return;
            try {
              const song = wedding.playlist[indexRef.current];
              if (song) player.loadVideoById(youtubeClip(song));
            } catch {
              setPlaying(false);
            }
          },
          onStateChange: (event) => {
            const state = window.YT?.PlayerState;
            if (!state) return;
            if (event.data === state.PLAYING || event.data === state.BUFFERING) {
              skips = 0;
              setPlaying(true);
            }
            if (event.data === state.PAUSED) setPlaying(false);
            if (event.data === state.ENDED) replay(false);
          },
          onError: () => replay(true),
        },
      });
    };

    const start = () => {
      if (userPaused.current) return;
      wantPlay.current = true;
      playCurrent();
    };

    const onGesture = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".music-dock")) return;
      start();
    };

    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      mount();
    };

    if (window.YT?.Player) mount();
    else if (!document.querySelector("script[data-yt-api]")) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.dataset.ytApi = "true";
      document.body.appendChild(tag);
    }

    window.addEventListener("hieu-que-open", start);
    window.addEventListener("pointerdown", onGesture);
    window.addEventListener("keydown", onGesture);

    return () => {
      cancelled = true;
      window.onYouTubeIframeAPIReady = previousReady;
      window.removeEventListener("hieu-que-open", start);
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
    };
  }, []);

  const onOrb = () => {
    const player = playerRef.current;
    const state = window.YT?.PlayerState;
    let current = -1;
    if (player && typeof player.getPlayerState === "function" && state) {
      try {
        current = player.getPlayerState();
      } catch {
        current = -1;
      }
    }
    const isPlaying = state ? current === state.PLAYING || current === state.BUFFERING : playing;
    if (!isPlaying) {
      userPaused.current = false;
      wantPlay.current = true;
      if (readyRef.current && player && typeof player.playVideo === "function") {
        try {
          player.playVideo();
        } catch {
          setPlaying(false);
        }
      }
      return;
    }
    userPaused.current = true;
    wantPlay.current = false;
    if (player && typeof player.pauseVideo === "function") {
      try {
        player.pauseVideo();
      } catch {
        /* The player can be mid-load. The paused flag still sticks. */
      }
    }
    setPlaying(false);
  };

  return (
    <div className="music-dock">
      <style>{`
        .music-icons {
          position: relative;
          width: 30px;
          height: 30px;
        }
        .music-icons .music-mark {
          position: absolute;
          inset: 0;
          width: 30px;
          height: 30px;
        }
        .music-pause { opacity: 0; }
        .music-orb.is-on .music-note { opacity: 0; }
        .music-orb.is-on .music-pause { opacity: 1; }
        @media (prefers-reduced-motion: no-preference) {
          .music-icons .music-mark { transition: opacity 0.18s ease; }
        }
      `}</style>
      <div ref={hostRef} />
      <button
        type="button"
        onClick={onOrb}
        aria-pressed={playing}
        aria-label={playing ? "Tạm dừng nhạc" : "Phát nhạc"}
        className={`music-orb ${playing ? "is-on" : ""}`}
      >
        <span className="music-ripple" aria-hidden />
        <span className="music-ripple music-ripple-late" aria-hidden />
        <span className="music-icons">
          <MusicNote />
          <MusicPause />
        </span>
      </button>
    </div>
  );
}

function MusicNote() {
  return (
    <svg className="music-mark music-note" viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="12.6" cy="22.5" rx="3.7" ry="2.45" fill="currentColor" transform="rotate(-24 12.6 22.5)" />
      <path d="M15.6 21.3V8.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M15.6 8.5c3.15.35 6.15 2.15 7.15 4.65"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MusicPause() {
  return (
    <svg className="music-mark music-pause" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="10.1" y="8.8" width="3.2" height="14.4" rx="1.6" fill="currentColor" />
      <rect x="18.7" y="8.8" width="3.2" height="14.4" rx="1.6" fill="currentColor" />
    </svg>
  );
}
