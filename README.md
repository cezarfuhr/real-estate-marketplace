# 🏡 Real Estate Marketplace

Plataforma moderna e completa para compra, venda e aluguel de imóveis com funcionalidades avançadas.

## 📋 Visão Geral

Marketplace de imóveis full-stack desenvolvido com as melhores tecnologias do mercado, oferecendo uma experiência rica e intuitiva para usuários e corretores.

## ✨ Principais Funcionalidades

### 🔍 Busca Avançada
- Filtros por tipo de imóvel, preço, localização, características
- Busca por texto livre
- Busca geolocalizada (proximidade)
- Ordenação personalizada

### 🗺️ Mapas Interativos
- Integração com Mapbox GL
- Visualização de imóveis em mapa
- Marcadores customizados com informações
- Navegação e zoom interativos
- Geocodificação de endereços

### 🏠 Tour Virtual 3D
- Suporte a imagens panorâmicas 360°
- Integração com Matterport e Kuula
- Visualizador interativo com Pannellum
- Rotação automática e controles de navegação

### 💰 Calculadora de Financiamento
- Cálculo de parcelas (Tabela Price)
- Simulação de entrada e prazo
- Tabela de amortização completa
- Cálculo de juros totais
- Interface intuitiva com sliders

### 📸 Galeria de Fotos
- Upload múltiplo de imagens
- Armazenamento em AWS S3
- Visualização em grid e fullscreen
- Ordenação de imagens
- Definição de imagem principal

### 📱 Design Responsivo
- Interface mobile-first
- Tailwind CSS para estilização
- Componentes reutilizáveis
- Experiência otimizada para todos os dispositivos

## 🎯 Novos Recursos (v2.0)

### ❤️ Sistema de Favoritos
- Salvar imóveis favoritos
- Lista personalizada
- Sincronização em tempo real
- Notificações de mudanças

### 📅 Agendamento de Visitas
- Agendar visitas online
- Calendário de disponibilidade
- Confirmação automática
- Lembretes e notificações
- Gerenciamento de horários

### ⭐ Sistema de Avaliações
- Avaliar imóveis visitados
- Sistema de 5 estrelas
- Comentários detalhados
- Média de avaliações
- Reviews verificados

### 💰 Sistema de Propostas
- Fazer ofertas personalizadas
- Negociação de preços
- Contrapropostas
- Histórico de negociações
- Status em tempo real

### 📨 Chat/Mensagens
- Chat direto com proprietários
- Histórico de conversas
- Status de leitura
- Notificações de mensagens
- Contexto do imóvel

### 🔔 Alertas e Notificações
- Alertas personalizados
- Filtros salvos
- Notificações push
- Email digest
- Novos imóveis automaticamente

### 🔄 Comparação de Imóveis
- Comparar até 4 imóveis
- Tabela lado a lado
- Gráficos comparativos
- Exportar PDF

### 📊 Dashboard Analytics
- Visualizações do imóvel
- Leads gerados
- Taxa de conversão
- Gráficos de performance
- Métricas detalhadas

### 📱 Compartilhamento Social
- WhatsApp, Facebook, Twitter
- Link compartilhável
- QR Code
- Tracking de shares

### ✅ Verificação de Identidade
- Verificação de CPF/CNPJ
- Upload de documentos
- Selo de verificado
- Maior confiança

## 🚀 Stack Tecnológica

### Backend
- **Runtime:** Node.js 20
- **Framework:** Express.js
- **Linguagem:** TypeScript
- **Database:** PostgreSQL 15 com extensão PostGIS
- **ORM:** Sequelize
- **Autenticação:** JWT (JSON Web Tokens)
- **Storage:** AWS S3
- **Mapas:** Mapbox Geocoding API

### Frontend
- **Framework:** Next.js 14
- **UI Library:** React 18
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Mapas:** Mapbox GL + React Map GL
- **Tour 3D:** Pannellum
- **State Management:** Zustand
- **HTTP Client:** Axios

### DevOps
- **Containerização:** Docker + Docker Compose
- **Database:** PostgreSQL com PostGIS (container oficial)
- **Proxy Reverso:** Nginx (opcional)

### Testes
- **Framework:** Jest
- **Backend:** Supertest para testes de API
- **Frontend:** React Testing Library
- **Cobertura:** Istanbul

## 📂 Estrutura do Projeto

```
real-estate-marketplace/
├── backend/                 # Microserviço Backend
│   ├── src/
│   │   ├── controllers/    # Controladores de rotas
│   │   ├── models/         # Models do Sequelize
│   │   ├── routes/         # Definição de rotas
│   │   ├── middleware/     # Middlewares (auth, upload, etc)
│   │   ├── services/       # Serviços (S3, Mapbox)
│   │   ├── utils/          # Utilitários
│   │   ├── types/          # Tipos TypeScript
│   │   └── index.ts        # Entry point
│   ├── database/           # Scripts SQL
│   ├── tests/              # Testes unitários e integração
│   ├── Dockerfile
│   └── package.json
│
├── frontend/               # Microserviço Frontend
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas Next.js
│   │   ├── services/      # API client
│   │   ├── utils/         # Utilitários e helpers
│   │   ├── types/         # Tipos TypeScript
│   │   └── styles/        # Estilos globais
│   ├── public/            # Arquivos estáticos
│   ├── tests/             # Testes
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml      # Orquestração de containers
├── .env.example           # Variáveis de ambiente (exemplo)
└── README.md              # Este arquivo
```

## 🛠️ Configuração e Instalação

### Pré-requisitos

- Docker e Docker Compose
- Node.js 20+ (para desenvolvimento local)
- Conta AWS (para S3)
- Token Mapbox (gratuito)

### 1. Clonar o Repositório

```bash
git clone <repository-url>
cd real-estate-marketplace
```

### 2. Configurar Variáveis de Ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais:

```env
# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=sua-senha-segura
POSTGRES_DB=real_estate

# Backend
JWT_SECRET=seu-jwt-secret-super-seguro

# AWS S3
AWS_ACCESS_KEY_ID=sua-access-key
AWS_SECRET_ACCESS_KEY=sua-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=nome-do-seu-bucket

# Mapbox
MAPBOX_ACCESS_TOKEN=seu-mapbox-token

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Iniciar com Docker Compose

```bash
# Iniciar todos os serviços
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar serviços
docker-compose down
```

Os serviços estarão disponíveis em:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **Database:** localhost:5432

### 4. Desenvolvimento Local (sem Docker)

#### Backend

```bash
cd backend
npm install
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 🧪 Executar Testes

### Backend

```bash
cd backend
npm test                 # Todos os testes
npm run test:unit        # Testes unitários
npm run test:integration # Testes de integração
```

### Frontend

```bash
cd frontend
npm test                 # Todos os testes
npm run test:watch      # Modo watch
```

## 📖 Documentação da API

### Autenticação

#### Registrar Usuário
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "senha123",
  "name": "Nome do Usuário",
  "phone": "+55 11 99999-9999"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "senha123"
}
```

#### Obter Perfil
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

### Propriedades

#### Listar Propriedades
```http
GET /api/properties?page=1&limit=20&propertyType=apartment&city=São Paulo
```

Parâmetros de query:
- `page`: Página (padrão: 1)
- `limit`: Itens por página (padrão: 20)
- `propertyType`: house | apartment | commercial | land
- `transactionType`: sale | rent
- `minPrice`, `maxPrice`: Faixa de preço
- `bedrooms`, `bathrooms`: Mínimo de quartos/banheiros
- `city`, `state`: Filtro por localização
- `lat`, `lng`, `radius`: Busca por proximidade (raio em km)
- `search`: Busca textual

#### Obter Propriedade por ID
```http
GET /api/properties/{id}
```

#### Criar Propriedade
```http
POST /api/properties
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Apartamento 3 quartos em São Paulo",
  "description": "Apartamento moderno...",
  "propertyType": "apartment",
  "transactionType": "sale",
  "price": 500000,
  "area": 120,
  "bedrooms": 3,
  "bathrooms": 2,
  "parkingSpaces": 2,
  "address": "Rua Exemplo, 123",
  "city": "São Paulo",
  "state": "SP",
  "zipCode": "01234-567",
  "latitude": -23.5505,
  "longitude": -46.6333,
  "virtualTourUrl": "https://..."
}
```

#### Atualizar Propriedade
```http
PUT /api/properties/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "price": 550000,
  "description": "Nova descrição..."
}
```

#### Deletar Propriedade
```http
DELETE /api/properties/{id}
Authorization: Bearer {token}
```

### Imagens

#### Upload de Imagens
```http
POST /api/images/{propertyId}
Authorization: Bearer {token}
Content-Type: multipart/form-data

images: [arquivo1, arquivo2, ...]
```

#### Deletar Imagem
```http
DELETE /api/images/{imageId}
Authorization: Bearer {token}
```

#### Definir Imagem Principal
```http
PATCH /api/images/{imageId}/primary
Authorization: Bearer {token}
```

## 🎨 Componentes Principais do Frontend

### PropertyMap
Componente de mapa interativo com marcadores de propriedades.

```tsx
import PropertyMap from '@/components/PropertyMap';

<PropertyMap
  properties={properties}
  center={[-46.6333, -23.5505]}
  zoom={12}
  onPropertyClick={(property) => console.log(property)}
/>
```

### VirtualTour
Componente para tour virtual 3D.

```tsx
import VirtualTour from '@/components/VirtualTour';

<VirtualTour
  tourUrl="https://my.matterport.com/show/?m=xxxxx"
  width="100%"
  height="600px"
/>
```

### MortgageCalculator
Calculadora de financiamento imobiliário.

```tsx
import MortgageCalculator from '@/components/MortgageCalculator';

<MortgageCalculator propertyPrice={500000} />
```

### PropertyFilters
Componente de filtros de busca.

```tsx
import PropertyFilters from '@/components/PropertyFilters';

<PropertyFilters
  onFilterChange={(filters) => console.log(filters)}
/>
```

## 🔐 Segurança

- ✅ Senhas hasheadas com bcrypt
- ✅ Autenticação JWT
- ✅ Validação de inputs
- ✅ Rate limiting
- ✅ Helmet.js para headers de segurança
- ✅ CORS configurado
- ✅ SQL injection prevention (ORM)
- ✅ XSS protection

## 🌍 Recursos de Geolocalização

O projeto utiliza PostGIS para funcionalidades geoespaciais avançadas:

- Busca por raio (proximidade)
- Cálculo de distâncias
- Geocodificação de endereços
- Reverse geocoding
- Índices espaciais para performance

## 📱 Responsividade

O frontend é totalmente responsivo usando Tailwind CSS:

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Grid responsivo
- Navegação mobile
- Componentes adaptáveis

## 🚀 Deploy

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm start
```

### Docker em Produção

```bash
docker-compose -f docker-compose.yml up -d
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👥 Autores

Desenvolvido com ❤️ para o mercado imobiliário moderno.

## 📞 Suporte

Para suporte, abra uma issue no GitHub ou entre em contato.

---

**Nota:** Lembre-se de configurar corretamente as variáveis de ambiente antes de executar em produção!
