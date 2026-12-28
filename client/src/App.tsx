import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from './shared/components/AppLayout';
import { AuthProvider } from './features/auth/context/AuthContext';
import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
import { LoginPage } from './features/auth/LoginPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { OrdersPage } from './features/orders/OrdersPage';
import { OrderDetailPage } from './features/orders/OrderDetailPage';
import { NewOrderPage } from './features/orders/NewOrderPage';
import { QuotePage } from './features/quotes/QuotePage';
import { PriceListPage } from './features/price-list/PriceListPage';
import { FinancesPage } from './features/finances/FinancesPage';
import { FastSalePage } from './features/fast-sale/FastSalePage';
import { CounterPage } from './features/counter/CounterPage';
import { AvatarStudioPage } from './features/avatar/AvatarStudioPage';
import { NotFoundPage } from './shared/components/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30, // 30s cache
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true,             element: <DashboardPage /> },
      { path: 'pedidos',         element: <OrdersPage /> },
      { path: 'pedidos/nuevo',   element: <NewOrderPage /> },
      { path: 'pedidos/:id',     element: <OrderDetailPage /> },
      { path: 'cotizador',       element: <QuotePage /> },
      { path: 'lista-precios',   element: <PriceListPage /> },
      { path: 'finanzas',        element: <FinancesPage /> },
      { path: 'venta-rapida',    element: <FastSalePage /> },
      { path: 'contador',        element: <CounterPage /> },
      { path: 'mi-hilito',       element: <AvatarStudioPage /> },
      { path: '*',              element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  );
}
