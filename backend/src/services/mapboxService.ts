import axios from 'axios';

const MAPBOX_TOKEN = process.env.MAPBOX_ACCESS_TOKEN;
const MAPBOX_GEOCODING_URL = 'https://api.mapbox.com/geocoding/v5/mapbox.places';

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  fullAddress: string;
}

/**
 * Geocodificar endereço usando Mapbox
 */
export const geocodeAddress = async (address: string): Promise<GeocodeResult | null> => {
  try {
    const encodedAddress = encodeURIComponent(address);
    const url = `${MAPBOX_GEOCODING_URL}/${encodedAddress}.json?access_token=${MAPBOX_TOKEN}`;

    const response = await axios.get(url);

    if (response.data.features && response.data.features.length > 0) {
      const feature = response.data.features[0];
      const [longitude, latitude] = feature.center;

      return {
        latitude,
        longitude,
        fullAddress: feature.place_name
      };
    }

    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};

/**
 * Reverse geocoding - obter endereço a partir de coordenadas
 */
export const reverseGeocode = async (
  latitude: number,
  longitude: number
): Promise<string | null> => {
  try {
    const url = `${MAPBOX_GEOCODING_URL}/${longitude},${latitude}.json?access_token=${MAPBOX_TOKEN}`;

    const response = await axios.get(url);

    if (response.data.features && response.data.features.length > 0) {
      return response.data.features[0].place_name;
    }

    return null;
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return null;
  }
};

/**
 * Calcular distância entre dois pontos (em km)
 * Usando fórmula de Haversine
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Raio da Terra em km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
};

const toRad = (value: number): number => {
  return (value * Math.PI) / 180;
};
