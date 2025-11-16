# Frontend - Real Estate Marketplace

Interface moderna e responsiva para o marketplace de imóveis.

## Tecnologias

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Mapbox GL
- Pannellum (tour 3D)

## Estrutura

```
src/
├── components/      # Componentes reutilizáveis
├── pages/          # Páginas Next.js
├── services/       # API client
├── utils/          # Helpers e formatadores
├── types/          # Tipos TypeScript
└── styles/         # Estilos globais
```

## Rodar Localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000)

## Testes

```bash
npm test
npm run test:watch
```

## Build para Produção

```bash
npm run build
npm start
```

## Componentes Principais

- **PropertyMap**: Mapa interativo com Mapbox
- **VirtualTour**: Tour virtual 3D
- **MortgageCalculator**: Calculadora de financiamento
- **PropertyFilters**: Filtros de busca
- **ImageGallery**: Galeria de fotos otimizada
