'use client';

import { useState, useEffect } from 'react';
import apiService from '@/services/api';

interface FavoriteButtonProps {
  propertyId: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function FavoriteButton({ propertyId, size = 'md' }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Verificar se está autenticado
    const token = apiService.getToken();
    setIsAuthenticated(!!token);

    if (token) {
      checkFavoriteStatus();
    }
  }, [propertyId]);

  const checkFavoriteStatus = async () => {
    try {
      const response = await apiService.checkFavorite(propertyId);
      setIsFavorite(response.isFavorite);
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      alert('Você precisa estar logado para adicionar favoritos');
      return;
    }

    setLoading(true);

    try {
      if (isFavorite) {
        await apiService.removeFavorite(propertyId);
        setIsFavorite(false);
      } else {
        await apiService.addFavorite(propertyId);
        setIsFavorite(true);
      }
    } catch (error: any) {
      console.error('Error toggling favorite:', error);
      alert(error.response?.data?.message || 'Erro ao atualizar favorito');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-10 h-10 text-xl',
    lg: 'w-12 h-12 text-2xl'
  };

  return (
    <button
      onClick={toggleFavorite}
      disabled={loading}
      className={`
        ${sizeClasses[size]}
        rounded-full
        flex items-center justify-center
        transition-all duration-200
        ${isFavorite
          ? 'bg-red-500 text-white hover:bg-red-600'
          : 'bg-white/80 text-gray-700 hover:bg-white hover:text-red-500'
        }
        ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        shadow-md hover:shadow-lg
      `}
      title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
    >
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
}
