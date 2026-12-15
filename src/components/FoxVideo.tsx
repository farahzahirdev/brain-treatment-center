"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "@/components/Icons";
import { FOX_VIDEO_ID, IMAGES } from "@/lib/constants";

/** Poster first; YouTube loads only after the visitor presses play. */
export default function FoxVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="fox-frame">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${FOX_VIDEO_ID}?autoplay=1&rel=0`}
          title="Dr. Julie Kim on FOX 5 about MeRT"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play video: Dr. Julie Kim on FOX 5 about MeRT">
          <Image src={IMAGES.fox5} alt="" fill sizes="(min-width: 821px) 45vw, 92vw" />
          <span className="fox-play">
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
}
