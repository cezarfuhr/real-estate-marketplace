'use client';

import Link from 'next/link';
import { Property } from '@/types';
import { formatCurrency, formatArea, getPropertyTypeLabel, getTransactionTypeLabel } from '@/utils/formatters';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const primaryImage = property.images?.find(img => img.isPrimary) || property.images?.[0];
  const imageUrl = primaryImage?.url || '/placeholder-property.jpg';

  return (
    <Link href={`/properties/${property.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
        {/* Imagem */}
        <div className="relative h-48 bg-gray-200">
          <img
            src={imageUrl}
            alt={property.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder-property.jpg';
            }}
          />

          {/* Badge de tipo de transação */}
          <div className="absolute top-2 left-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              property.transactionType === 'sale'
                ? 'bg-green-500 text-white'
                : 'bg-blue-500 text-white'
            }`}>
              {getTransactionTypeLabel(property.transactionType)}
            </span>
          </div>

          {/* Badge de destaque */}
          {property.featured && (
            <div className="absolute top-2 right-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500 text-white">
                ⭐ Destaque
              </span>
            </div>
          )}
        </div>

        {/* Conteúdo */}
        <div className="p-4">
          {/* Preço */}
          <div className="text-2xl font-bold text-primary-600 mb-2">
            {formatCurrency(property.price)}
          </div>

          {/* Título */}
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
            {property.title}
          </h3>

          {/* Tipo */}
          <p className="text-sm text-gray-600 mb-3">
            {getPropertyTypeLabel(property.propertyType)}
          </p>

          {/* Características */}
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            {property.bedrooms && (
              <span className="flex items-center gap-1">
                🛏️ {property.bedrooms}
              </span>
            )}
            {property.bathrooms && (
              <span className="flex items-center gap-1">
                🚿 {property.bathrooms}
              </span>
            )}
            {property.area && (
              <span className="flex items-center gap-1">
                📐 {formatArea(property.area)}
              </span>
            )}
          </div>

          {/* Localização */}
          <div className="flex items-start gap-1 text-sm text-gray-500">
            <span>📍</span>
            <span className="line-clamp-2">
              {property.city}, {property.state}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
