# Quick Start Guide - Cosmic Wellness Frontend

## Errors Fixed ✅

The following issues have been resolved:
- ✅ Zustand store persist middleware errors
- ✅ Package dependency conflicts
- ✅ TypeScript configuration issues
- ✅ Header component store integration

## Installation Steps

### 1. Install Dependencies
```bash
cd cosmicowellness-frontend
npm install
```

If you encounter any installation issues, try:
```bash
npm install --legacy-peer-deps
```

### 2. Start Development Server
```bash
npm run dev
```

The app will start on: **http://localhost:5173** (Vite default) or **http://localhost:3000**

## Testing Without Backend

If you want to test the frontend without the backend running:

1. The app will load but API calls will fail
2. You can still see the UI and navigation
3. Authentication won't work without Keycloak
4. Product data won't load without the backend

## Testing With Backend

### Step 1: Start Backend Services
```bash
cd ../ecom-microservices
docker-compose -f deploy/docker/docker-compose.yml up -d
```

### Step 2: Wait for Services to Start
Check services are running:
- API Gateway: http://localhost:8080
- Keycloak: http://localhost:8443

### Step 3: Configure Keycloak Client

**Important:** You need to create a Keycloak client for the frontend.

1. Go to: http://localhost:8443
2. Login to Keycloak Admin Console
3. Select Realm: **ecom-app**
4. Go to: **Clients** → **Create Client**
5. Configure:
   - **Client ID**: `ecom-frontend`
   - **Client Protocol**: `openid-connect`
   - **Client Authentication**: OFF (public client)
   - **Standard Flow**: ON
   - **Direct Access Grants**: ON

6. Set URLs:
   - **Root URL**: `http://localhost:3000`
   - **Valid Redirect URIs**:
     - `http://localhost:3000/*`
     - `http://localhost:5173/*`
   - **Valid Post Logout Redirect URIs**: `+`
   - **Web Origins**: `*`

7. Advanced Settings:
   - **Proof Key for Code Exchange Code Challenge Method**: S256

8. Click **Save**

### Step 4: Start Frontend
```bash
npm run dev
```

## Simplified Testing (Without Keycloak)

If you want to test without authentication, you can temporarily disable Keycloak:

1. Comment out Keycloak in `App.tsx`:

```tsx
// Wrap children directly without KeycloakProvider
return (
  <Router>
    <Layout>
      {/* routes */}
    </Layout>
    <Toaster />
  </Router>
);
```

2. Mock authentication in components:
- Set `isAuthenticated` to `true` in authStore
- Mock user data

## Common Issues & Solutions

### Issue: "Cannot find module 'zustand'"
**Solution:**
```bash
npm install zustand
```

### Issue: "React Hot Toast not working"
**Solution:**
```bash
npm install react-hot-toast
```

### Issue: Keycloak connection error
**Solution:**
- Verify Keycloak is running: http://localhost:8443
- Check `.env` file has correct KEYCLOAK_URL
- Ensure client is created in Keycloak

### Issue: API calls failing
**Solution:**
- Verify API Gateway is running: http://localhost:8080
- Check browser console for CORS errors
- Verify backend services are healthy

### Issue: TypeScript errors
**Solution:**
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install

# Or ignore TypeScript errors temporarily
npm run dev -- --force
```

### Issue: Port already in use
**Solution:**
```bash
# Change port in vite.config.ts
server: {
  port: 3001, // Change to any available port
}
```

## Features to Test

1. **Browse Products**
   - Visit home page
   - Click on product categories
   - Search for products

2. **Product Details**
   - Click on any product
   - View recommendations section
   - Add to wishlist (heart icon)

3. **Wishlist**
   - Click heart icon on products
   - Visit /wishlist to see saved items

4. **Cart** (requires authentication)
   - Login first
   - Add products to cart
   - View cart page
   - Update quantities

5. **Checkout** (requires authentication)
   - Add items to cart
   - Click checkout
   - Fill shipping info
   - Place order

## Development Tips

### Hot Module Replacement (HMR)
Vite provides instant HMR - just save your files and see changes immediately!

### TypeScript Checking
```bash
# Check for TypeScript errors
npm run build
```

### Code Formatting
```bash
# Run ESLint
npm run lint
```

### Browser DevTools
- Open DevTools (F12)
- Check **Console** tab for errors
- Check **Network** tab for API calls
- Check **Application** > **Local Storage** for stored data

## File Structure Overview

```
src/
├── components/      → Reusable UI (Header, Footer, ProductCard)
├── pages/          → Full pages (Home, Products, Cart, etc.)
├── services/       → API calls (productService, cartService)
├── context/        → State management (stores)
├── hooks/          → Custom React hooks
├── utils/          → Helper functions (recommendations)
├── types/          → TypeScript interfaces
├── App.tsx         → Main app with routing
└── main.tsx        → Entry point
```

## Next Steps

Once the app is running:

1. ✅ Test all pages and navigation
2. ✅ Try the recommendation system
3. ✅ Test responsive design (mobile view)
4. ✅ Customize colors in `tailwind.config.js`
5. ✅ Add your own product data
6. ✅ Deploy to production

## Need Help?

- Check `README.md` for full documentation
- Check `SETUP.md` for detailed setup guide
- Review browser console for errors
- Check backend logs for API issues

---

Happy Coding! 🚀
