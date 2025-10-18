import { createBrowserRouter, RouterProvider } from 'react-router';

import Home from './pages/Home';
import Cart from './pages/cart/Cart';
import AppLayout from './layouts/AppLayout';
import Error from './components/Error';

import Menu, { loader as menuLoader } from './pages/menu/Menu';
import CreateOrder, { action as createOrderAction } from './pages/order/CreateOrder';
import Order, { loader as orderLoader } from './pages/order/Order';
import { action as updateOrderAction } from './components/order/UpdateOrder';

const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        errorElement: <Error />,

        children: [
            { path: '/', element: <Home /> },
            { path: '/menu', element: <Menu />, loader: menuLoader },
            { path: '/cart', element: <Cart /> },
            { path: '/order/new', element: <CreateOrder />, action: createOrderAction },
            {
                path: '/order/:id',
                element: <Order />,
                errorElement: <Error />,
                loader: orderLoader,
                action: updateOrderAction,
            },

            { path: '*', element: <h1>404 not found</h1> },
        ],
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}
