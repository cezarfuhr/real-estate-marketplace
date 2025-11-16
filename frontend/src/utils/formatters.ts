/**
 * Formatar valor em moeda brasileira
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

/**
 * Formatar número com separadores de milhares
 */
export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('pt-BR').format(value);
};

/**
 * Formatar área em m²
 */
export const formatArea = (area: number): string => {
  return `${formatNumber(area)} m²`;
};

/**
 * Obter tipo de imóvel traduzido
 */
export const getPropertyTypeLabel = (type: string): string => {
  const types: Record<string, string> = {
    house: 'Casa',
    apartment: 'Apartamento',
    commercial: 'Comercial',
    land: 'Terreno',
  };
  return types[type] || type;
};

/**
 * Obter tipo de transação traduzido
 */
export const getTransactionTypeLabel = (type: string): string => {
  const types: Record<string, string> = {
    sale: 'Venda',
    rent: 'Aluguel',
  };
  return types[type] || type;
};
