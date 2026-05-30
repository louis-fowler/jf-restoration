"use client";

import { useState } from "react";
import Image from "next/image";

export default function ImageGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="pdp__gallery">
      <div className="pdp__main-image">
        <Image
          src={images[active]}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          style={{ objectFit: "contain" }}
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="pdp__thumbnails">
          {images.map((src, i) => (
            <button
              key={i}
              className={`pdp__thumb${i === active ? " pdp__thumb--active" : ""}`}
              onClick={() => setActive(i)}
              type="button"
              aria-label={`View image ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${name} view ${i + 1}`}
                fill
                sizes="(max-width: 768px) 25vw, 14vw"
                style={{ objectFit: "cover" }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

ImageGallery.displayName = "ImageGallery";
