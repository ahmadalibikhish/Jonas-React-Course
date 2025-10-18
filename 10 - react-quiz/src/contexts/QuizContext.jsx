import { createContext, useContext, useEffect, useReducer } from 'react';

const QuizContext = createContext();

const initialState = {
    questions: [],

    // loading, error, ready, active, finish
    status: 'loading',
    index: 0,
    answer: null,
    points: 0,
    highscore: 0,
    secondsRemaining: 0,
};

function reducer(state, action) {
    switch (action.type) {
        case 'dataReceived':
            return { ...state, questions: action.payload, status: 'ready' };

        case 'dataFailed':
            return { ...state, status: 'error' };

        case 'start':
            return { ...state, status: 'active', secondsRemaining: 600 };

        case 'newAnswer': {
            const question = state.questions.at(state.index);

            return {
                ...state,
                answer: action.payload,
                points: state.points + (question.correctOption === action.payload ? question.points : 0),
            };
        }

        case 'nextQuestion':
            return { ...state, index: state.index + 1, answer: null };

        case 'finished':
            return {
                ...state,
                status: 'finished',
                highscore: Math.max(state.highscore, state.points),
                answer: null,
            };

        case 'restart':
            return { ...state, status: 'ready', index: 0, answer: null, points: 0 };

        case 'updateTimer':
            return { ...state, secondsRemaining: state.secondsRemaining - 1 };

        default:
            throw new Error('Unknown action!');
    }
}

export function QuizProvider({ children }) {
    const [{ questions, status, index, answer, points, highscore, secondsRemaining }, dispatch] = useReducer(
        reducer,
        initialState
    );

    const questionsCount = questions.length;
    const maxPoints = questions.reduce((acc, question) => acc + question.points, 0);

    useEffect(function () {
        async function fetchQuestions() {
            try {
                const res = await fetch('http://localhost:8000/questions');
                const data = await res.json();

                dispatch({ type: 'dataReceived', payload: data });
            } catch (err) {
                console.error(err);

                dispatch({ type: 'dataFailed' });
            }
        }

        fetchQuestions();
    }, []);

    return (
        <QuizContext.Provider
            value={{
                questions,
                status,
                index,
                answer,
                points,
                highscore,
                secondsRemaining,
                questionsCount,
                maxPoints,
                dispatch,
            }}
        >
            {' '}
            {children}
        </QuizContext.Provider>
    );
}

export function useQuiz() {
    const context = useContext(QuizContext);

    if (context === undefined) throw new Error('Context was used outside of provider');

    return context;
}
