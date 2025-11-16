import { useEffect, useState } from 'react';
import Head from 'next/head';
import { Property, PropertyFilters } from '@/types';
import PropertyCard from '@/components/PropertyCard';
import PropertyFiltersComponent from '@/components/PropertyFilters';
import PropertyMap from '@/components/PropertyMap';
import apiService from '@/services/api';

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  useEffect(() => {
    loadFeaturedProperties();
  }, []);

  useEffect(() => {
    loadProperties();
  }, [filters]);

  const loadFeaturedProperties = async () => {
    try {
      const response = await apiService.getFeaturedProperties();
      setFeaturedProperties(response.properties || []);
    } catch (error) {
      console.error('Error loading featured properties:', error);
    }
  };

  const loadProperties = async () => {
    setLoading(true);
    try {
      const response = await apiService.getProperties(filters);
      setProperties(response.properties || []);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Real Estate Marketplace - Encontre seu imóvel ideal</title>
        <meta name="description" content="Marketplace de imóveis com busca avançada, mapas interativos e tour virtual 3D" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-primary-600">
                🏡 Real Estate Marketplace
              </h1>
              <nav className="flex gap-4">
                <a href="/" className="text-gray-700 hover:text-primary-600">Início</a>
                <a href="/properties" className="text-gray-700 hover:text-primary-600">Imóveis</a>
                <a href="/login" className="text-gray-700 hover:text-primary-600">Login</a>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Encontre o Imóvel dos Seus Sonhos
            </h2>
            <p className="text-xl mb-8">
              Busca avançada, mapas interativos e tours virtuais 3D
            </p>
          </div>
        </section>

        {/* Featured Properties */}
        {featuredProperties.length > 0 && (
          <section className="container mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6">Imóveis em Destaque</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </section>
        )}

        {/* Main Content */}
        <section className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Filters */}
            <div className="lg:col-span-1">
              <PropertyFiltersComponent onFilterChange={setFilters} />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* View Mode Toggle */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  Todos os Imóveis ({properties.length})
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-4 py-2 rounded-lg ${
                      viewMode === 'grid'
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-700 border'
                    }`}
                  >
                    🔲 Grade
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`px-4 py-2 rounded-lg ${
                      viewMode === 'map'
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-700 border'
                    }`}
                  >
                    🗺️ Mapa
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Carregando imóveis...</p>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              ) : (
                <div className="h-[600px] rounded-lg overflow-hidden shadow-lg">
                  <PropertyMap properties={properties} />
                </div>
              )}

              {!loading && properties.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg">
                  <p className="text-gray-500 text-lg">
                    Nenhum imóvel encontrado com os filtros selecionados.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p>&copy; 2024 Real Estate Marketplace. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
