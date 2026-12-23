
import { useEffect, useRef } from 'react'

const MusicPlayer = () => {
    const audioRef = useRef(null)

    useEffect(() => {
        const audio = new Audio('/bg.mp3')
        audio.loop = true
        audio.volume = 0.25
        audioRef.current = audio

        audio.play().catch(error => {
            console.log('Music autoplay blocked:', error)
        })

        return () => {
            audio.pause()
            audio.currentTime = 0
        }
    }, [])

    return null
}

export default MusicPlayer
