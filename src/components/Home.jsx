import { useState } from 'react'
import TableCard from "./TableCard"
import './home.css'

import Streak from './Streak'

const Home = () => {
 const [name, setName] = useState(() => {
    return localStorage.getItem('playerName') || ''
})

const [submitted, setSubmitted] = useState(() => {
    return !!localStorage.getItem('playerName')
})

const handleSubmit = (e) => {
    e.preventDefault()

    if (name.trim() !== '') {
        const playerName = name.trim()

        localStorage.setItem('playerName', playerName)
        setName(playerName)
        setSubmitted(true)
    }
}
    return (
        <>

            {!submitted ? (
                <div className="welcome">
                    <h1>HEY THERE! </h1>
                    <h3>First, what's your name?</h3>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Enter your name..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <button type="submit">Let's Gooo</button>
                    </form>
                </div>
            ) : (
               
<>
    <div className="home-page">
        <h1 className="home-title">
            HEY {name.toUpperCase()}!!!!
        </h1>

        <div className="home-layout">

            <div className="tables-section">
                <h3>Pick a table to start the QUIZ!</h3>

                <div className="main-page">
                    <TableCard number={2} />
                    <TableCard number={3} />
                    <TableCard number={4} />
                    <TableCard number={6} />
                    <TableCard number={7} />
                    <TableCard number={8} />
                    <TableCard number={9} />
                </div>
            </div>

            <aside className="streak-section">
                <Streak />
            </aside>

        </div>
    </div>
</>

            )}
        </>
    )
}

export default Home