# Cosmic Wellness - Frontend

A modern, feature-rich React.js frontend for the Cosmic Wellness cosmetic ecommerce platform.

## Features

### Core Ecommerce Features
- 🛍️ **Product Catalog** - Browse products with advanced filtering and search
- 🔍 **Smart Search** - Search by product name, description, or category
- 📦 **Product Details** - Detailed product pages with image galleries
- 🛒 **Shopping Cart** - Add, remove, and manage cart items
- 💳 **Checkout** - Secure checkout process with shipping and payment info
- 📋 **Order Management** - View order history and order details
- 👤 **User Profile** - Manage personal information and addresses

### Modern Features
- ❤️ **Wishlist** - Save favorite products for later
- 🎯 **Recommendation System** - AI-powered product recommendations
  - Content-based filtering (similar products by category and price)
  - Collaborative filtering (popular in category)
- 🔐 **Authentication** - Keycloak OAuth2/OpenID Connect integration
- 📱 **Responsive Design** - Mobile-first, works on all devices
- 🎨 **Modern UI** - Beautiful interface with Tailwind CSS
- ⚡ **Fast Performance** - Optimized with Vite and React
- 🔔 **Toast Notifications** - User-friendly feedback messages
- 💾 **State Persistence** - Cart and wishlist persist across sessions

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Authentication**: Keycloak JS
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Prerequisites

- Node.js 18+ and npm
- Backend services running (API Gateway, Keycloak, microservices)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_KEYCLOAK_URL=http://localhost:8443
VITE_KEYCLOAK_REALM=ecom-app
VITE_KEYCLOAK_CLIENT_ID=ecom-frontend
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── Loading.tsx
│   └── ProductCard.tsx
├── pages/              # Page components
│   ├── Home.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Orders.tsx
│   ├── Profile.tsx
│   └── Wishlist.tsx
├── services/           # API services
│   ├── api.ts
│   ├── productService.ts
│   ├── cartService.ts
│   ├── orderService.ts
│   └── userService.ts
├── context/            # State management
│   ├── authStore.ts
│   ├── cartStore.ts
│   ├── wishlistStore.ts
│   └── KeycloakProvider.tsx
├── hooks/              # Custom React hooks
│   └── useProducts.ts
├── utils/              # Utility functions
│   └── recommendations.ts
├── types/              # TypeScript types
│   └── index.ts
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## Features Guide

### Recommendation System

The app includes a sophisticated recommendation engine with two strategies:

1. **Content-Based Filtering**:
   - Recommends products similar to the current product
   - Based on category, price range, and name similarity
   - Shown on product detail pages

2. **Collaborative Filtering**:
   - Recommends popular products in the same category
   - Shown on home page and category pages

### Authentication Flow

1. User clicks "Login" button
2. Redirected to Keycloak login page
3. After successful authentication, JWT token is stored
4. Token is automatically included in API requests
5. Token refresh happens automatically every minute

### Shopping Flow

1. Browse products on home or products page
2. Click product to view details
3. Add to cart or wishlist
4. View cart and adjust quantities
5. Proceed to checkout
6. Fill shipping and payment information
7. Place order
8. View order confirmation and history

## API Integration

The frontend communicates with the backend through:

- **API Gateway**: `http://localhost:8080`
- **Endpoints**:
  - `/api/products` - Product catalog
  - `/api/cart` - Shopping cart
  - `/api/orders` - Order management
  - `/api/users` - User profile

All requests include:
- `Authorization: Bearer <token>` header
- `X-User-ID` header for cart/order operations

## Styling

The app uses Tailwind CSS with a custom color scheme:

- **Primary Color**: Pink/Magenta (`primary-*`)
- **Font**: Inter (Google Fonts)
- **Responsive Breakpoints**: sm, md, lg, xl

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Code splitting with React lazy loading
- Image optimization
- Efficient re-renders with React.memo
- Zustand for lightweight state management
- Vite for fast builds and HMR

## Security

- OAuth2/OpenID Connect authentication
- JWT token management
- Secure HTTP-only cookies (when configured)
- XSS protection
- CORS configuration

## Troubleshooting

### Keycloak Connection Issues
- Ensure Keycloak is running on port 8443
- Check realm and client configuration
- Verify redirect URIs in Keycloak admin

### API Connection Issues
- Verify API Gateway is running on port 8080
- Check CORS configuration
- Ensure backend services are healthy

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues or questions:
- GitHub Issues: [Create an issue]
- Email: support@cosmicowellness.com

## Roadmap

- [ ] Product reviews and ratings
- [ ] Advanced filters (brand, skin type, etc.)
- [ ] Product comparison
- [ ] Social sharing
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark mode
- [ ] PWA support

---

Built with ❤️ by the Cosmic Wellness team
