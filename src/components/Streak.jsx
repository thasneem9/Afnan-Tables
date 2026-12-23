
import { useState, useEffect } from 'react'
import './streak.css'

const getToday = () => {
    const date = new Date()
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}

const getYesterday = () => {
    const date = new Date()
    date.setDate(date.getDate() - 1)
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}

const Streak = () => {
    const [streak, setStreak] = useState(() => {
        const savedStreak = Number(localStorage.getItem('streak')) || 0
        const lastPlayed = localStorage.getItem('lastPlayed')

        if (lastPlayed === getToday() || lastPlayed === getYesterday()) {
            return savedStreak
        }

        return 0
    })

    useEffect(() => {
        window.updateStreak = () => {
            const today = getToday()
            const yesterday = getYesterday()
            const lastPlayed = localStorage.getItem('lastPlayed')
            let newStreak = Number(localStorage.getItem('streak')) || 0

            if (lastPlayed !== today) {
                newStreak = lastPlayed === yesterday ? newStreak + 1 : 1

                localStorage.setItem('streak', newStreak)
                localStorage.setItem('lastPlayed', today)
            }

            setStreak(newStreak)
        }

        return () => {
            delete window.updateStreak
        }
    }, [])

    return (
        <div className="streak-card">
            <div className="streak-fire">🔥</div>
            <h2>{streak} Day Streak</h2>
            <p>Keep the flame alive!</p>
            <div className="streak-days">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                    <span key={i}>{day}</span>
                ))}
            </div>
        </div>
    )
}

export default Streak
