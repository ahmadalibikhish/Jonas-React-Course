import { useQuiz } from '../contexts/QuizContext';

export default function NextButton() {
    const { answer, index, questionsCount, dispatch } = useQuiz();

    const lastQuestion = index === questionsCount - 1;

    if (answer === null) return;

    return (
        <button
            className="btn btn-ui"
            onClick={() => dispatch({ type: lastQuestion ? 'finished' : 'nextQuestion' })}
        >
            {lastQuestion ? 'Finish' : 'Next'}
        </button>
    );
}
