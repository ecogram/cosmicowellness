import React, { createContext, useContext, useEffect, useState } from 'react';
import Keycloak from 'keycloak-js';
import { useAuthStore } from './authStore';
import { userService } from '../services/userService';

interface KeycloakContextType {
  keycloak: Keycloak | null;
  initialized: boolean;
  authenticated: boolean;
}

const KeycloakContext = createContext<KeycloakContextType>({
  keycloak: null,
  initialized: false,
  authenticated: false,
});

export const useKeycloak = () => useContext(KeycloakContext);

interface KeycloakProviderProps {
  children: React.ReactNode;
}

export const KeycloakProvider: React.FC<KeycloakProviderProps> = ({ children }) => {
  const [keycloak, setKeycloak] = useState<Keycloak | null>(null);
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const { login, logout } = useAuthStore();

  useEffect(() => {
    const keycloakConfig = {
      url: import.meta.env.VITE_KEYCLOAK_URL || 'http://localhost:8443',
      realm: import.meta.env.VITE_KEYCLOAK_REALM || 'ecom-app',
      clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'ecom-frontend',
    };

    const keycloakInstance = new Keycloak(keycloakConfig);

    keycloakInstance
      .init({
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
        pkceMethod: 'S256',
      })
      .then(async (auth) => {
        setKeycloak(keycloakInstance);
        setInitialized(true);
        setAuthenticated(auth);

        if (auth && keycloakInstance.token) {
          // Fetch user data from backend
          try {
            const keycloakId = keycloakInstance.subject;
            if (keycloakId) {
              // In a real app, you'd fetch the user by keycloakId
              // For now, we'll use a mock or assume user registration
              const user = {
                id: keycloakId,
                keyCloakId: keycloakId,
                firstName: keycloakInstance.tokenParsed?.given_name || '',
                lastName: keycloakInstance.tokenParsed?.family_name || '',
                email: keycloakInstance.tokenParsed?.email || '',
                phone: '',
                role: 'CUSTOMER' as const,
                address: {
                  street: '',
                  city: '',
                  state: '',
                  country: '',
                  zipcode: '',
                },
              };
              login(user, keycloakInstance.token);
            }
          } catch (error) {
            console.error('Error fetching user data:', error);
          }
        }

        // Token refresh
        setInterval(() => {
          keycloakInstance
            .updateToken(70)
            .then((refreshed) => {
              if (refreshed && keycloakInstance.token) {
                localStorage.setItem('token', keycloakInstance.token);
              }
            })
            .catch(() => {
              console.error('Failed to refresh token');
              logout();
            });
        }, 60000);
      })
      .catch((error) => {
        console.error('Keycloak initialization failed:', error);
        setInitialized(true);
      });
  }, []);

  return (
    <KeycloakContext.Provider value={{ keycloak, initialized, authenticated }}>
      {children}
    </KeycloakContext.Provider>
  );
};
