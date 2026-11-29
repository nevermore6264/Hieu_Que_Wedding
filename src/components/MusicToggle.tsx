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
        {playing ? <MusicNote /> : <MusicStaff />}
      </button>
    </div>
  );
}

function MusicNote() {
  return (
    <svg className="music-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M13.2 24.2V8.6l11.6-2.2v11.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="10.2" cy="24.2" rx="3.3" ry="2.35" fill="currentColor" transform="rotate(-20 10.2 24.2)" />
      <ellipse cx="21.8" cy="20.6" rx="3.3" ry="2.35" fill="currentColor" transform="rotate(-20 21.8 20.6)" />
    </svg>
  );
}

function MusicStaff() {
  return (
    <svg className="music-mark music-staff" viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M5.5 12.2h21M5.5 15.35h21M5.5 18.5h21M5.5 21.65h21M5.5 24.8h21" strokeWidth="1.15" />
        <path d="M5.5 12.2v12.6" strokeWidth="1.25" />
      </g>
      <g className="music-staff-note">
        <ellipse cx="18.6" cy="20.05" rx="2.7" ry="1.9" fill="currentColor" transform="rotate(-18 18.6 20.05)" />
        <path d="M20.8 19.4V11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M20.8 11c2.4.55 4.4 2 4.2 3.7-1.5-.9-2.9-1.2-4.2-.7" fill="currentColor" />
      </g>
    </svg>
  );
}
