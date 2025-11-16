# Backend - Real Estate Marketplace API

API RESTful para o marketplace de imóveis.

## Tecnologias

- Node.js + Express
- TypeScript
- PostgreSQL + PostGIS
- Sequelize ORM
- JWT Authentication
- AWS S3
- Mapbox Geocoding API

## Estrutura

```
src/
├── controllers/      # Lógica de negócio
├── models/          # Models do banco de dados
├── routes/          # Definição de rotas
├── middleware/      # Autenticação, validação, upload
├── services/        # Serviços externos (S3, Mapbox)
├── utils/           # Utilitários
└── types/           # Tipos TypeScript
```

## Rodar Localmente

```bash
npm install
npm run dev
```

## Testes

```bash
npm test
npm run test:unit
npm run test:integration
```

## Build

```bash
npm run build
npm start
```
