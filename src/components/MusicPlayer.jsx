import { useState, useEffect, useRef } from 'react'

const MusicPlayer = () => {
    const [musicOn, setMusicOn] = useState(true)
    const audioRef = useRef(null)

useEffect(() => {
    audioRef.current = new Audio('/bg.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.25

    audioRef.current.play()
        .catch(error => console.log('Autoplay blocked:', error))

    return () => {
        audioRef.current.pause()
    }
}, [])

    const toggleMusic = async () => {
        if (musicOn) {
            audioRef.current.pause()
            setMusicOn(false)
        } else {
            try {
                await audioRef.current.play()
                setMusicOn(true)
            } catch (error) {
                console.log('Could not play music:', error)
            }
        }
    }

    return (
        <button className="music-toggle" onClick={toggleMusic}>
            {musicOn ? '🔊 Music ON' : '🔇 Music OFF'}
        </button>
    )
}

export default MusicPlayer