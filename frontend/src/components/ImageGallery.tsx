'use client';

import { useState } from 'react';
import { PropertyImage } from '@/types';

interface ImageGalleryProps {
  images: PropertyImage[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-96 bg-gray-200 flex items-center justify-center rounded-lg">
        <p className="text-gray-500">Sem imagens disponíveis</p>
      </div>
    );
  }

  const sortedImages = [...images].sort((a, b) => a.orderIndex - b.orderIndex);
  const selectedImage = sortedImages[selectedIndex];

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % sortedImages.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + sortedImages.length) % sortedImages.length);
  };

  return (
    <>
      {/* Galeria principal */}
      <div className="space-y-4">
        {/* Imagem principal */}
        <div className="relative w-full h-96 bg-gray-200 rounded-lg overflow-hidden group">
          <img
            src={selectedImage.url}
            alt={`Imagem ${selectedIndex + 1}`}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => setIsFullscreen(true)}
          />

          {/* Botões de navegação */}
          {sortedImages.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition opacity-0 group-hover:opacity-100"
              >
                ❮
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition opacity-0 group-hover:opacity-100"
              >
                ❯
              </button>
            </>
          )}

          {/* Contador */}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {selectedIndex + 1} / {sortedImages.length}
          </div>

          {/* Botão fullscreen */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-lg hover:bg-black/70 transition"
          >
            🔍
          </button>
        </div>

        {/* Miniaturas */}
        {sortedImages.length > 1 && (
          <div className="grid grid-cols-6 gap-2">
            {sortedImages.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedIndex(index)}
                className={`relative h-20 rounded-lg overflow-hidden border-2 transition ${
                  index === selectedIndex
                    ? 'border-primary-500'
                    : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img
                  src={image.url}
                  alt={`Miniatura ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Modal fullscreen */}
      {isFullscreen && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300"
          >
            ✕
          </button>

          <div className="relative max-w-7xl max-h-full">
            <img
              src={selectedImage.url}
              alt={`Imagem ${selectedIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {sortedImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 text-white p-4 rounded-full hover:bg-white/30 transition text-2xl"
                >
                  ❮
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 text-white p-4 rounded-full hover:bg-white/30 transition text-2xl"
                >
                  ❯
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
