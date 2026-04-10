import Image from "next/image";
import React from "react";

interface ComicImage {
  src: string;
  alt: string;
  caption: string;
}

interface ComicViewerProps {
  images: ComicImage[];
}

export default function ComicViewer({ images }: ComicViewerProps) {
  return (
    <div className="flex flex-col items-center my-10 w-full">
      <div className="flex flex-col gap-8 w-full">
        {images.map((img, index) => (
          <div key={index} className="flex flex-col items-center w-full">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-md border theme-border bg-[var(--bg-card)]">
              <Image
                src={img.src}
                alt={img.alt}
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto object-cover"
              />
            </div>
            {img.caption && (
              <p className="theme-text-muted text-sm mt-3 text-center">
                {img.caption}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
