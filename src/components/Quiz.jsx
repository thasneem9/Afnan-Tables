import './quiz.css'
import { useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MusicPlayer from './MusicPlayer'
const Quiz = () => {

    useEffect(() => {
   const bgMusic = new Audio(
    `${import.meta.env.BASE_URL}bg.mp3`
)
    bgMusic.loop = true
    bgMusic.volume = 0.25

    bgMusic.play().catch(() => {
        console.log('Waiting for user interaction to play music')
    })

    return () => {
        bgMusic.pause()
    }
}, [])


const navigate = useNavigate()

    const location = useLocation()
    const number = location.state ?? 1

    // Generate questions in random order
 const [questions] = useState(() =>
    Array.from({ length: 10 }, (_, i) => i + 1)
        .sort(() => Math.random() - 0.5)
)

    const [question, setQuestion] = useState(0)
    const [answer, setAnswer] = useState('')
    const [time, setTime] = useState(10)
    const [score, setScore] = useState(0)
    const [feedback, setFeedback] = useState(null)
    const [meme, setMeme] = useState('')
    
    const correctAnswer = number * questions[question]
const isCorrect = Number(answer) === correctAnswer

    // Timer
    useEffect(() => {
        if (question >= 10 || feedback) return

        const timer = setInterval(() => {
            setTime(prev => prev - 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [question, feedback])

    // Handle timeout
    useEffect(() => {
        if (time === 0 && !feedback) {
            checkAnswer()
        }
    }, [time])

    // Check answer
  const checkAnswer = () => {
    if (feedback) return

    const correctAnswer = number * questions[question]
    const isCorrect = Number(answer) === correctAnswer

    if (isCorrect) {
        setScore(prev => prev + 1)

       const sound = new Audio(
    `${import.meta.env.BASE_URL}correct.mp3`
)
        sound.volume = 1
        sound.play().catch(error => console.log('Correct sound error:', error))
    } else {
      const sound = new Audio(
    `${import.meta.env.BASE_URL}wrong.mp3`
)
        sound.volume = 1
        sound.play().catch(error => console.log('Wrong sound error:', error))
    }

    setFeedback({ correct: isCorrect, answer: correctAnswer })

    setTimeout(() => {
        setQuestion(prev => prev + 1)
        setAnswer('')
        setTime(10)
        setFeedback(null)
    }, 1500)
}

useEffect(() => {
    if (question === 10) {
        const today = new Date().toDateString()
        const yesterday = new Date(Date.now() - 86400000).toDateString()

        const lastPlayed = localStorage.getItem('lastPlayed')
        let streak = Number(localStorage.getItem('streak')) || 0

        if (lastPlayed !== today) {
            streak = lastPlayed === yesterday ? streak + 1 : 1

            localStorage.setItem('streak', streak)
            localStorage.setItem('lastPlayed', today)
        }
    }
}, [question])
useEffect(() => {
    if (question === 10) {
        const folder = score <= 6 ? 'lose_memes' : 'win_memes'

        const randomMeme = Math.floor(Math.random() * 12) + 1

        setMeme(
            `${import.meta.env.BASE_URL}${folder}/meme${randomMeme}.png`
        )
    }
}, [question])
if (question >= 10) {
    return (
        <div className="quiz-main">
            <h2>Quiz completed! 🎉</h2>

            <h3>Your score: {score}/10</h3>

            <img
                src={meme}
                alt="Your quiz result meme"
                className="result-meme"
            />
        </div>
    )
}

    return (
        <div className="quiz-main">
                <MusicPlayer />
             <button
            className="back-button"
            onClick={() => navigate('/')}
            title="Back to tables"
        >
            ←
        </button>
            <p>Table of {number}</p>

            <h2>
                {number} × {questions[question]}
            </h2>

            <p>Time left: {time}s</p>

            <input
                className="answer"
                type="number"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') checkAnswer()
                }}
                placeholder="Enter answer"
                autoFocus
                disabled={!!feedback}
            />

            <button onClick={checkAnswer} disabled={!!feedback}>
                Submit
            </button>

            {feedback && (
                <h3 className={feedback.correct ? 'correct' : 'wrong'}>
                    {feedback.correct
                        ? 'Correct! 🎉'
                        : `Wrong! The correct answer is ${feedback.answer}`}
                </h3>
            )}
        </div>
    )
}

export default Quiz