'use client';

import { Property } from '@/types';

interface ShareButtonsProps {
  property: Property;
}

export default function ShareButtons({ property }: ShareButtonsProps) {
  const propertyUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/properties/${property.id}`
    : '';

  const shareText = `Confira este imóvel: ${property.title} - ${property.city}`;

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${propertyUrl}`)}`;
    window.open(url, '_blank');
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(propertyUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(propertyUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareToEmail = () => {
    const subject = `Confira este imóvel: ${property.title}`;
    const body = `${shareText}\n\n${propertyUrl}`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(propertyUrl);
      alert('Link copiado!');
    } catch (error) {
      alert('Erro ao copiar link');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold mb-4">Compartilhar</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <button
          onClick={shareToWhatsApp}
          className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition"
        >
          <span>📱</span>
          WhatsApp
        </button>

        <button
          onClick={shareToFacebook}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <span>👍</span>
          Facebook
        </button>

        <button
          onClick={shareToTwitter}
          className="flex items-center justify-center gap-2 bg-sky-500 text-white px-4 py-3 rounded-lg hover:bg-sky-600 transition"
        >
          <span>🐦</span>
          Twitter
        </button>

        <button
          onClick={shareToEmail}
          className="flex items-center justify-center gap-2 bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition"
        >
          <span>📧</span>
          Email
        </button>

        <button
          onClick={copyLink}
          className="flex items-center justify-center gap-2 bg-gray-800 text-white px-4 py-3 rounded-lg hover:bg-gray-900 transition"
        >
          <span>🔗</span>
          Copiar Link
        </button>
      </div>
    </div>
  );
}
