# Cosmic Wellness Frontend - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd cosmicowellness-frontend
npm install
```

### 2. Configure Environment
The `.env` file is already configured with default values:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_KEYCLOAK_URL=http://localhost:8443
VITE_KEYCLOAK_REALM=ecom-app
VITE_KEYCLOAK_CLIENT_ID=ecom-frontend
```

### 3. Start Development Server
```bash
npm run dev
```

Visit: `http://localhost:3000`

## Backend Setup Requirements

Before running the frontend, ensure the following backend services are running:

### 1. Start Backend Services
```bash
cd ../ecom-microservices
# Start all services using Docker Compose
docker-compose -f deploy/docker/docker-compose.yml up -d
```

### 2. Configure Keycloak

The frontend needs a Keycloak client configured:

1. Access Keycloak Admin: `http://localhost:8443`
2. Login with admin credentials
3. Go to Realm: `ecom-app`
4. Create a new client:
   - **Client ID**: `ecom-frontend`
   - **Client Protocol**: openid-connect
   - **Access Type**: public
   - **Valid Redirect URIs**:
     - `http://localhost:3000/*`
     - `http://localhost:5173/*` (Vite dev server)
   - **Web Origins**: `http://localhost:3000`
   - **PKCE**: S256 (enabled)

### 3. Verify Backend Services

Check that these services are running:
- API Gateway: `http://localhost:8080`
- Keycloak: `http://localhost:8443`
- Eureka: `http://localhost:8761`
- Product Service: `http://localhost:8081`
- User Service: `http://localhost:8082`
- Order Service: `http://localhost:8083`

## Development Workflow

### Running the App
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Project Structure Overview
```
cosmicowellness-frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── context/        # State management (Zustand)
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript definitions
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── .env                # Environment variables
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
├── vite.config.ts      # Vite config
└── tailwind.config.js  # Tailwind CSS config
```

## Key Features Implemented

### 1. Authentication
- Keycloak OAuth2/OpenID Connect integration
- Automatic token refresh
- Protected routes
- User profile management

### 2. Product Catalog
- Product browsing with filters
- Search functionality
- Category-based filtering
- Price range filtering
- Sorting options

### 3. Product Details
- Image gallery
- Add to cart
- Add to wishlist
- Related products recommendations

### 4. Shopping Cart
- Add/remove items
- Update quantities
- View cart total
- Shipping calculations

### 5. Checkout
- Shipping information form
- Payment information (UI only)
- Order summary
- Place order

### 6. Order Management
- Order history
- Order details
- Order status tracking

### 7. Wishlist
- Save favorite products
- Quick access from any page
- Persistent across sessions

### 8. Recommendation System
**Content-Based Filtering:**
- Analyzes product similarity by category, price, and name
- Recommends products similar to currently viewed item
- Scores recommendations based on multiple factors

**Collaborative Filtering:**
- Recommends popular products in same category
- Shows trending and featured products

### 9. User Profile
- View and edit profile information
- Manage shipping address
- Update contact details

## State Management

The app uses **Zustand** for state management with three stores:

1. **authStore** - User authentication state
2. **cartStore** - Shopping cart state
3. **wishlistStore** - Wishlist state

All stores persist to localStorage for seamless user experience.

## API Integration

### API Client Configuration
- Base URL: `http://localhost:8080`
- Timeout: 10 seconds
- Automatic token injection
- Error handling with toast notifications

### Available Services
- `productService` - Product CRUD operations
- `cartService` - Cart management
- `orderService` - Order operations
- `userService` - User management

## Styling

### Tailwind CSS
The app uses a custom Tailwind configuration with:
- Custom color palette (primary: pink/magenta)
- Responsive breakpoints
- Custom utilities
- Inter font family

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly UI elements

## Testing the Application

### 1. Test Product Browsing
- Visit home page
- Browse featured products
- Use category filters
- Search for products

### 2. Test Authentication
- Click "Login" button
- Authenticate via Keycloak
- Verify user menu appears

### 3. Test Shopping Flow
1. Add products to cart
2. View cart
3. Update quantities
4. Proceed to checkout
5. Fill shipping/payment info
6. Place order
7. View order confirmation

### 4. Test Recommendations
- Open any product detail page
- Scroll to "Recommended for You" section
- Verify recommendations are relevant

### 5. Test Wishlist
- Click heart icon on products
- Visit wishlist page
- Remove items from wishlist

## Troubleshooting

### Issue: "Network Error" when calling API
**Solution**:
- Verify API Gateway is running on port 8080
- Check backend services are healthy
- Verify CORS configuration

### Issue: "Failed to fetch Keycloak configuration"
**Solution**:
- Ensure Keycloak is running on port 8443
- Verify realm name is correct
- Check client configuration in Keycloak

### Issue: "Cannot find module" errors
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Products not loading
**Solution**:
- Verify Product Service is running
- Check API Gateway routing
- Open browser DevTools Network tab to inspect requests

### Issue: Cart not persisting
**Solution**:
- Check localStorage is enabled
- Verify user is authenticated
- Check X-User-ID header is being sent

## Production Deployment

### 1. Build the Application
```bash
npm run build
```

This creates an optimized build in the `dist` directory.

### 2. Configure Environment Variables
Update `.env` with production values:
```env
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_KEYCLOAK_URL=https://auth.yourdomain.com
VITE_KEYCLOAK_REALM=ecom-app
VITE_KEYCLOAK_CLIENT_ID=ecom-frontend
```

### 3. Deploy
Deploy the `dist` directory to your hosting service:
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **AWS S3**: Upload to S3 bucket with CloudFront
- **Nginx**: Serve from `/usr/share/nginx/html`

### 4. Update Keycloak
Add production URLs to Keycloak client:
- Valid Redirect URIs: `https://yourdomain.com/*`
- Web Origins: `https://yourdomain.com`

## Performance Optimization

The app is optimized for performance:
- Code splitting with React lazy loading
- Efficient state management with Zustand
- Optimized images and assets
- Minimal re-renders with React.memo
- Fast builds with Vite

## Security Considerations

- OAuth2/OpenID Connect authentication
- JWT tokens stored securely
- API requests include authentication headers
- Protected routes for sensitive pages
- Input validation on forms
- XSS protection

## Browser Support

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Next Steps

After setup, you can:
1. Customize the color scheme in `tailwind.config.js`
2. Add more product categories
3. Implement product reviews
4. Add advanced filters
5. Integrate payment gateway
6. Add email notifications
7. Implement PWA features

## Support

For issues or questions:
- Check the main README.md
- Review the backend documentation
- Contact: support@cosmicowellness.com

---

Happy coding! 🚀
