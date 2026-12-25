"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { SpotifyData } from "@/lib/activity/spotify";
import { PaintedHeading } from "../painted";

type Track = NonNullable<SpotifyData>;

const POLL_MS = 30_000;

function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

/** Takes no room until there is a song, then unfolds (.fold in globals.css) and fades from song to song. */
export default function SpotifyWidget() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    const ask = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/spotify");
        if (res.status === 200) setTrack(await res.json());
      } catch {
        // keep showing the last known song on network errors
      }
    };

    ask();
    const id = setInterval(ask, POLL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fold min-w-0" data-open={track !== null}>
      <div className="relative min-w-0">
        <AnimatePresence mode="popLayout">
          {track && (
            <motion.div
              key={`${track.songUrl} ${track.isPlaying}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex w-full flex-col gap-3"
            >
              <h2 className="font-display text-xl font-bold text-[color:var(--color-fg)]">
                <PaintedHeading text="Spotify Activity" />
              </h2>
              <NowPlaying track={track} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function NowPlaying({ track }: { track: Track }) {
  return (
    <div className="flex min-w-0 items-center gap-4">
      {/* Vinyl record */}
      <div
        className={`relative h-28 w-28 flex-none ${
          track.isPlaying ? "animate-spin [animation-duration:3s]" : "opacity-40"
        }`}
      >
        <Image
          src="/vinyl.png"
          alt=""
          aria-hidden="true"
          fill
          className="object-contain"
          sizes="112px"
        />
        <div className="absolute inset-1/3 overflow-hidden rounded-full">
          <Image
            src={track.albumArt}
            alt=""
            aria-hidden="true"
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>
      </div>

      {/* Song info */}
      <div className="min-w-0 flex-1 text-sm text-[color:var(--color-fg-muted)]">
        <p className="truncate text-base font-semibold text-[color:var(--color-fg)]">
          <a
            href={track.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[color:var(--color-primary-700)]"
          >
            {track.title}
          </a>
        </p>
        <p className="truncate">{track.artist}</p>
        {track.playlistName && (
          <p className="truncate">
            {track.playlistUrl ? (
              <a
                href={track.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--color-primary-700)]"
              >
                in: {track.playlistName}
              </a>
            ) : (
              `in: ${track.playlistName}`
            )}
          </p>
        )}
        <p className="mt-2 text-[color:var(--color-primary-600)]">
          {track.isPlaying
            ? "Playing now"
            : `Last played${track.playedAt ? ` ${formatRelativeTime(track.playedAt)}` : ""}`}
        </p>
      </div>
    </div>
  );
}
