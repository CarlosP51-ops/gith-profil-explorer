import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from './App';
import './App.css';

// Configuration du QueryClient pour la gestion du cache
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes avant que les données soient considérées comme périmées
      cacheTime: 10 * 60 * 1000, // 10 minutes de conservation en cache
      retry: 3, // 3 tentatives en cas d'erreur
      refetchOnWindowFocus: true, // Recharge les données au retour sur la fenêtre
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);