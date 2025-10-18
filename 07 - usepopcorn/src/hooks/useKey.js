import { useEffect } from 'react';

export function useKey(key, callback) {
    useEffect(
        function () {
            const closeWithEscape = e => e.key.toLowerCase() === key.toLowerCase() && callback();

            document.addEventListener('keydown', closeWithEscape);

            return () => document.removeEventListener('keydown', closeWithEscape);
        },
        [key, callback]
    );
}
