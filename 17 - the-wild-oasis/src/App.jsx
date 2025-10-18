import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';

const AppLayout = lazy(() => import('./ui/AppLayout'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Bookings = lazy(() => import('./pages/Bookings'));
const Cabins = lazy(() => import('./pages/Cabins'));
const Users = lazy(() => import('./pages/Users'));
const Settings = lazy(() => import('./pages/Settings'));
const Account = lazy(() => import('./pages/Account'));
const Login = lazy(() => import('./pages/Login'));
const PageNotFound = lazy(() => import('./pages/PageNotFound'));
const Checkin = lazy(() => import('./pages/Checkin'));
const Booking = lazy(() => import('./pages/Booking'));
const ProtectedRoute = lazy(() => import('./ui/ProtectedRoute'));
import GlobalStyles from './styles/GlobalStyles';
import { DarkModeProvider } from './context/DarkModeContext';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60,
            retry: 2,
        },
    },
});

export default function App() {
    return (
        <DarkModeProvider>
            <QueryClientProvider client={queryClient}>
                <ReactQueryDevtools />

                <GlobalStyles />
                <Toaster
                    position="top-right"
                    gutter={12}
                    containerStyle={{ margin: '8px' }}
                    toastOptions={{
                        success: { duration: 3000 },
                        error: { duration: 4000 },
                        style: {
                            fontSize: '16px',
                            maxWidth: '500px',
                            padding: ' 16px 24px',
                            color: 'var(--color-grey-700)',
                            backgroundColor: 'var(--color-grey-0)',
                        },
                    }}
                />

                <BrowserRouter>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <AppLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard" element={<Dashboard />} />

                            <Route path="/cabins" element={<Cabins />} />

                            <Route path="/bookings" element={<Bookings />} />
                            <Route path="/bookings/:bookingId" element={<Booking />} />
                            <Route path="/checkin/:bookingId" element={<Checkin />} />

                            <Route path="/users" element={<Users />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/account" element={<Account />} />
                        </Route>

                        <Route path="/login" element={<Login />} />

                        <Route path="*" element={<PageNotFound />} />
                    </Routes>
                </BrowserRouter>
            </QueryClientProvider>
        </DarkModeProvider>
    );
}
