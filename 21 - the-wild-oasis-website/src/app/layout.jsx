import localFont from 'next/font/local';
import NextTopLoader from 'nextjs-toploader';

import Header from '@/components/Header';
import '../styles/globals.css';
import PageTransition from '@/components/PageTransition';
import ReservationProvider from '@/context/ReservationContext';

export const metadata = {
    // title: 'The Wild Oasis',
    title: {
        template: '%s | The Wild Oasis',
        default: 'Welcome / The Wild Oasis',
    },
    description:
        'Luxurious cabin hotel, located in the heart of the Italian Dolomites, surrounded by beautiful mountains and dark forests',
};

const font = localFont({
    src: '../../public/fonts/iransans.woff2',
    display: 'swap',
});

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body
                className={`${font.className} antialiased bg-primary-950 text-primary-100 min-h-screen flex flex-col`}
            >
                <NextTopLoader color="#b7c7d7" showSpinner={false} easing="linear" />
                <Header />

                <div className="flex-1 px-8 py-12 grid">
                    <main className="max-w-7xl mx-auto w-full">
                        <ReservationProvider>
                            <PageTransition>{children}</PageTransition>
                        </ReservationProvider>
                    </main>
                </div>
            </body>
        </html>
    );
}
