"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ImageOff } from "lucide-react";

interface ProductImageGalleryProps {
  title: string;
  thumbnail: string;
  images: string[];
}

export function ProductImageGallery({ images, thumbnail, title }: ProductImageGalleryProps) {
  const galleryImages = useMemo(() => {
    const combined = [thumbnail, ...images].filter(Boolean);
    return Array.from(new Set(combined));
  }, [images, thumbnail]);
  const [selectedImage, setSelectedImage] = useState(galleryImages[0] ?? "");
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const hasSelectedImage = selectedImage && !failedImages.has(selectedImage);

  return (
    <section aria-label="Product images">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-white">
        {hasSelectedImage ? (
          <Image
            alt={title}
            className="object-contain p-6"
            fill
            onError={() => {
              setFailedImages((current) => new Set(current).add(selectedImage));
            }}
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
            src={selectedImage}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-500">
            <ImageOff className="h-10 w-10" aria-hidden="true" />
            <span className="text-sm">Image unavailable</span>
          </div>
        )}
      </div>

      {galleryImages.length > 1 ? (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {galleryImages.map((image, index) => (
            <button
              aria-label={`View product image ${index + 1}`}
              aria-pressed={selectedImage === image}
              className="relative aspect-square overflow-hidden rounded-md border border-line bg-white transition hover:border-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 aria-pressed:border-brand-700"
              key={image}
              onClick={() => setSelectedImage(image)}
              type="button"
            >
              <Image alt="" className="object-contain p-1" fill sizes="96px" src={image} />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
