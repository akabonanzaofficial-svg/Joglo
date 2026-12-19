'use client';

import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import type { PropertyImage } from '@/lib/properties';

type GalleryLightboxProps = {
  images: PropertyImage[];
  title: string;
  startIndex: number;
  onClose: () => void;
};

export default function GalleryLightbox({ images, title, startIndex, onClose }: GalleryLightboxProps) {
  const [index, setIndex] = useState(startIndex);

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-stone-950/95 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="flex items-center justify-between px-5 py-4 text-white">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">{title}</p>
          <p className="text-sm font-medium">
            {images[index].label} · {index + 1} / {images.length}
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Tutup galeri"
          className="rounded-full bg-white/10 p-2.5 transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-4">
        <button
          onClick={prev}
          aria-label="Gambar sebelumnya"
          className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 md:left-8"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <img
          key={images[index].url}
          src={images[index].url}
          alt={images[index].label}
          className="max-h-full max-w-full rounded-xl object-contain shadow-2xl animate-in zoom-in-95 duration-200"
        />
        <button
          onClick={next}
          aria-label="Gambar berikutnya"
          className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 md:right-8"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="flex justify-center gap-2 overflow-x-auto px-5 pb-6">
        {images.map((img, i) => (
          <button
            key={img.url}
            onClick={() => setIndex(i)}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${
              i === index ? 'border-amber-400' : 'border-transparent opacity-50 hover:opacity-90'
            }`}
          >
            <img src={img.url} alt={img.label} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function GalleryBadge() {
  return (
    <span className="pointer-events-none absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-stone-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
      <Expand className="h-3.5 w-3.5" />
      Lihat Galeri
    </span>
  );
}
