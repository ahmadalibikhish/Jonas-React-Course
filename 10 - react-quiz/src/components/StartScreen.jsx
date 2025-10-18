import { useQuiz } from '../contexts/QuizContext';

export default function StartScreen() {
    const { questionsCount, dispatch } = useQuiz();

    return (
        <div className="start">
            <h2>Welcome to The React Quiz !</h2>
            <h3>{questionsCount} questions to test your React mastery</h3>

            <button className="btn bt-ui" onClick={() => dispatch({ type: 'start' })}>
                Let's start
            </button>
        </div>
    );
}
