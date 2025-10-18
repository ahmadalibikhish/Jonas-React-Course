import { Outlet, useNavigation } from 'react-router';

import Header from '../components/ui/Header';
import CartOverview from '../components/cart/CartOverview';
import Loader from '../components/Loader';

export default function AppLayout() {
    const navigation = useNavigation();
    const isLoading = navigation.state === 'loading';

    return (
        <div className="grid h-screen grid-rows-[auto_1fr_auto]">
            {isLoading && <Loader />}
            <Header />

            <div className="overflow-scroll">
                <main>
                    <Outlet />
                </main>
            </div>

            <CartOverview />
        </div>
    );
}
