"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  photos: TournamentDTO["photos"];
  altFallback: string;
};

export default function PhotoGallery({ photos, altFallback }: Props) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
        {photos.map((photo, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative block aspect-square cursor-zoom-in overflow-hidden rounded-lg bg-zinc-100"
            title={photo.caption}
          >
            <Image
              src={photo.url}
              alt={photo.caption || altFallback}
              fill
              sizes="(max-width: 639px) 100vw, 250px"
              className="object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={photos.map((photo) => ({
          src: photo.url,
          alt: photo.caption || altFallback,
          title: photo.caption,
        }))}
        plugins={[Zoom]}
      />
    </>
  );
}
