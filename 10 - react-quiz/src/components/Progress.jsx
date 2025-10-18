import { useQuiz } from '../contexts/QuizContext';

export default function Progress() {
    const { index, questionsCount, points, maxPoints, answer } = useQuiz();

    return (
        <header className="progress">
            <progress max={questionsCount} value={index + Number(answer !== null)} />

            <p>
                Question <strong>{index + 1}</strong> / {questionsCount}
            </p>

            <p>
                <strong>{points}</strong> / {maxPoints} Points
            </p>
        </header>
    );
}
