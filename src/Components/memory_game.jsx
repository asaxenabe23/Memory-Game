import React, { useState,useEffect } from 'react'
import './memory_game.css'

const memory_game = () => {
    const [gridSize, setGridSize] = useState(4)
    const [cards, setCards] = useState([])
    const [flipped, setFlipped] = useState([])
    const [solved, setSolved] = useState([])
    const [disabled, setDisabled] = useState(false)
    const [won, setWon] = useState(false)
    const [mismatched, setMismatched] = useState([]) 

    const handleGridSizeChange = (e) => {
        const size = parseInt(e.target.value)
        if (size >= 2 && size <= 10) {
            setGridSize(size)
        }
    }

    const initializeGame = () => {
        const totalCards = gridSize * gridSize
        const pairCount = Math.floor(totalCards / 2)
        const numbers = [...Array(pairCount).keys()].map((n) => n + 1)

        const shuffleCards = [...numbers, ...numbers]
            .sort(() => Math.random() - 0.5)
            .slice(0, totalCards)
            .map((number, index) => ({ id: index, number }))

        setCards(shuffleCards)
        setFlipped([])
        setSolved([])
        setMismatched([])
        setWon(false)
        setDisabled(false)
    }

    const checkMatch = (secondId) => {
        const firstId = flipped[0]          
        const firstCard = cards.find(c => c.id === firstId)
        const secondCard = cards.find(c => c.id === secondId)

        if (firstCard.number === secondCard.number) {
            setSolved((prev) => [...prev, firstId, secondId])
            setFlipped([])
            setDisabled(false)
        } else {
            setMismatched([firstId, secondId])
            setTimeout(() => {
                setFlipped([])
                setMismatched([])
                setDisabled(false)
            }, 800)
        }
    }

    const handleClick = (id) => {
        if (disabled || won) return
        if (flipped.includes(id)) return 

        if (flipped.length === 0) {
            setFlipped([id])
            return
        }

        if (flipped.length === 1) {
            setFlipped([flipped[0], id])
            setDisabled(true)
            checkMatch(id)
        }
    }

    useEffect(() => {
        if (solved.length === cards.length && cards.length > 0) {
            setWon(true)
        }
    }, [solved, cards])

    useEffect(() => {
        initializeGame()
    }, [gridSize])

    const isFlipped = (id) => flipped.includes(id) || solved.includes(id)
    const isSolved = (id) => solved.includes(id)
    const isMismatched = (id) => mismatched.includes(id)

    return (
        <div className='box'>
            <h1 className='heading'>MEMORY MAGIC: CARD MATCHING</h1>

            {/* Input */}
            <div className='grid'>
                <label htmlFor="gridsize">Grid Size (max 10): </label>
                <input
                    type="number"
                    id='gridsize'
                    min="2"
                    max="10"
                    value={gridSize}
                    onChange={handleGridSizeChange}
                    className='insidegrid'
                />
            </div>

            {/* Game board */}
            <div
                className='board'
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                    width: `min(100%, ${gridSize * 5.5}rem)`,
                }}
            >
                {cards.map((card) => {
                    const flippedNow = isFlipped(card.id)
                    const solvedNow = isSolved(card.id)
                    const mismatchNow = isMismatched(card.id)

                    return (
                        <div
                            key={card.id}
                            className={
                                `designCard
                                ${flippedNow ? ' flipped' : ''}
                                ${solvedNow ? ' solved' : ''}
                                ${mismatchNow ? ' mismatch' : ''}`
                            }
                            onClick={() => handleClick(card.id)}
                        >
                            {flippedNow ? card.number : "?"}
                        </div>
                    )
                })}
            </div>

            {/* Result */}
            {won && (
                <div className='winning'>
                    You Won! 🎉
                </div>
            )}

            {/* Play Again / Reset */}
            <button onClick={initializeGame}>
                {won ? "Play Again" : "Reset"}
            </button>
        </div>
    )
}

export default memory_game