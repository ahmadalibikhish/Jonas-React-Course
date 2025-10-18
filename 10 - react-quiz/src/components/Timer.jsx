import { useEffect } from 'react';
import { useQuiz } from '../contexts/QuizContext';

export default function Timer() {
    const { secondsRemaining, dispatch } = useQuiz();

    const minutes = String(Math.floor(secondsRemaining / 60)).padStart(2, '0');
    const seconds = String(secondsRemaining % 60).padStart(2, '0');

    useEffect(
        function () {
            const interval = setInterval(function () {
                if (secondsRemaining === 0) dispatch({ type: 'finished' });
                else dispatch({ type: 'updateTimer' });
            }, 1000);

            return () => clearInterval(interval);
        },
        [secondsRemaining, dispatch]
    );

    return (
        <div className="timer">
            {minutes}:{seconds}
        </div>
    );
}
