import { useEffect, useState } from 'react';

import { PostProvider } from './contexts/PostContext';
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import Archive from './components/Archive/Archive';
import Footer from './components/Footer/footer';

export default function App() {
    const [isFakeDark, setIsFakeDark] = useState(false);

    useEffect(
        function () {
            document.documentElement.classList.toggle('fake-dark-mode');
        },
        [isFakeDark]
    );

    return (
        <section>
            <button onClick={() => setIsFakeDark(isFakeDark => !isFakeDark)} className="btn-fake-dark-mode">
                {isFakeDark ? '☀️' : '🌙'}
            </button>

            <PostProvider>
                <Header />

                <Main />

                <Archive />
                <Footer />
            </PostProvider>
        </section>
    );
}
