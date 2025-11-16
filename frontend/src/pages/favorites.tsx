import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import PropertyCard from '@/components/PropertyCard';
import apiService from '@/services/api';

interface Favorite {
  id: string;
  property: any;
  createdAt: string;
}

export default function Favorites() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = apiService.getToken();
    if (!token) {
      router.push('/login');
      return;
    }

    setIsAuthenticated(true);
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const response = await apiService.getFavorites();
      setFavorites(response.favorites || []);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Meus Favoritos - Real Estate Marketplace</title>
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
          <h1 className="text-3xl font-bold mb-8">
            ❤️ Meus Favoritos
          </h1>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Carregando favoritos...</p>
            </div>
          ) : favorites.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-gray-500 text-lg mb-4">
                Você ainda não tem imóveis favoritos.
              </p>
              <button
                onClick={() => router.push('/')}
                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
              >
                Explorar Imóveis
              </button>
            </div>
          ) : (
            <>
              <p className="text-gray-600 mb-6">
                Você tem {favorites.length} {favorites.length === 1 ? 'imóvel favorito' : 'imóveis favoritos'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((favorite) => (
                  <PropertyCard
                    key={favorite.id}
                    property={favorite.property}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
