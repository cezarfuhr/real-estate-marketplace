import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Property } from '@/types';
import apiService from '@/services/api';
import ImageGallery from '@/components/ImageGallery';
import VirtualTour from '@/components/VirtualTour';
import MortgageCalculator from '@/components/MortgageCalculator';
import PropertyMap from '@/components/PropertyMap';
import { formatCurrency, formatArea, getPropertyTypeLabel, getTransactionTypeLabel } from '@/utils/formatters';

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadProperty();
    }
  }, [id]);

  const loadProperty = async () => {
    try {
      const response = await apiService.getProperty(id as string);
      setProperty(response.property);
    } catch (error) {
      console.error('Error loading property:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  if (!property) {
    return <div className="min-h-screen flex items-center justify-center">Imóvel não encontrado</div>;
  }

  return (
    <>
      <Head>
        <title>{property.title} - Real Estate Marketplace</title>
        <meta name="description" content={property.description || property.title} />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <button
              onClick={() => router.back()}
              className="text-primary-600 hover:text-primary-700 mb-2"
            >
              ← Voltar
            </button>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna Principal */}
            <div className="lg:col-span-2 space-y-8">
              {/* Galeria de Imagens */}
              {property.images && property.images.length > 0 && (
                <ImageGallery images={property.images} />
              )}

              {/* Informações Básicas */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                      {property.title}
                    </h1>
                    <p className="text-gray-600">
                      📍 {property.address}, {property.city} - {property.state}
                    </p>
                  </div>
                  <div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      property.transactionType === 'sale'
                        ? 'bg-green-500 text-white'
                        : 'bg-blue-500 text-white'
                    }`}>
                      {getTransactionTypeLabel(property.transactionType)}
                    </span>
                  </div>
                </div>

                <div className="text-4xl font-bold text-primary-600 mb-6">
                  {formatCurrency(property.price)}
                </div>

                {/* Características */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {property.bedrooms && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-2">🛏️</div>
                      <div className="font-semibold">{property.bedrooms}</div>
                      <div className="text-sm text-gray-600">Quartos</div>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-2">🚿</div>
                      <div className="font-semibold">{property.bathrooms}</div>
                      <div className="text-sm text-gray-600">Banheiros</div>
                    </div>
                  )}
                  {property.area && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-2">📐</div>
                      <div className="font-semibold">{formatArea(property.area)}</div>
                      <div className="text-sm text-gray-600">Área</div>
                    </div>
                  )}
                  {property.parkingSpaces && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-2">🚗</div>
                      <div className="font-semibold">{property.parkingSpaces}</div>
                      <div className="text-sm text-gray-600">Vagas</div>
                    </div>
                  )}
                </div>

                {/* Descrição */}
                {property.description && (
                  <div>
                    <h2 className="text-xl font-bold mb-3">Descrição</h2>
                    <p className="text-gray-700 whitespace-pre-line">
                      {property.description}
                    </p>
                  </div>
                )}
              </div>

              {/* Tour Virtual */}
              {property.virtualTourUrl && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold mb-4">Tour Virtual 3D</h2>
                  <VirtualTour tourUrl={property.virtualTourUrl} />
                </div>
              )}

              {/* Mapa */}
              {property.latitude && property.longitude && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold mb-4">Localização</h2>
                  <div className="h-96 rounded-lg overflow-hidden">
                    <PropertyMap
                      properties={[property]}
                      center={[property.longitude, property.latitude]}
                      zoom={15}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Informações do Vendedor */}
              {property.user && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold mb-4">Contato</h3>
                  <div className="space-y-3">
                    <p className="font-semibold">{property.user.name}</p>
                    <p className="text-gray-600">{property.user.email}</p>
                    {property.user.phone && (
                      <p className="text-gray-600">{property.user.phone}</p>
                    )}
                    <button className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition">
                      Entrar em Contato
                    </button>
                  </div>
                </div>
              )}

              {/* Calculadora */}
              {property.transactionType === 'sale' && (
                <MortgageCalculator propertyPrice={property.price} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
