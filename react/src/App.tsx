import React, { useState, useCallback, useRef, useEffect, useReducer } from 'react'
import { GuessTheNumberGame } from '../../game'
import './App.css'

const MIN_NUMBER = 1
const MAX_NUMBER = 10

interface GameState {
  attempts: number
  isGameOver: boolean
  lastResult: string
}

type GameAction =
  | { type: 'GUESS_MADE'; attempts: number; isGameOver: boolean; result: string }
  | { type: 'GAME_RESTARTED' }

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'GUESS_MADE':
      return {
        attempts: action.attempts,
        isGameOver: action.isGameOver,
        lastResult: action.result,
      }
    case 'GAME_RESTARTED':
      return {
        attempts: 0,
        isGameOver: false,
        lastResult: '',
      }
    default:
      return state
  }
}

function App() {
  const [game] = useState(() => new GuessTheNumberGame())
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('Think of a number between 1 and 10!')

  const [gameState, dispatch] = useReducer(gameReducer, {
    attempts: 0,
    isGameOver: false,
    lastResult: '',
  })

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [gameState.isGameOver])

  const handleGuess = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      const num = parseInt(guess, 10)
      if (isNaN(num) || num < MIN_NUMBER || num > MAX_NUMBER) {
        setMessage(`Please enter a valid number between ${MIN_NUMBER} and ${MAX_NUMBER}.`)
        return
      }

      const result = game.guess(num)
      setMessage(result)
      setGuess('')

      dispatch({
        type: 'GUESS_MADE',
        attempts: game.attempts,
        isGameOver: game.isGameOver,
        result,
      })
    },
    [guess, game]
  )

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setGuess(e.target.value)
  }, [])

  const handleRestart = useCallback(() => {
    game.restart()
    setGuess('')
    setMessage('Think of a number between 1 and 10!')
    dispatch({ type: 'GAME_RESTARTED' })
  }, [game])

  const getMessageClass = () => {
    if (message.includes('Too low')) return 'game-message too-low'
    if (message.includes('Too high')) return 'game-message too-high'
    if (message.includes('Correct')) return 'game-message correct'
    return 'game-message'
  }

  return (
    <div className="game-container">
      <h1 className="game-title">🎯 Guess the Number!</h1>
      <p className="game-subtitle">
        I'm thinking of a number between {MIN_NUMBER} and {MAX_NUMBER}
      </p>

      <form onSubmit={handleGuess} className="game-form">
        <label htmlFor="guess-input" className="sr-only">
          Enter your guess
        </label>
        <input
          id="guess-input"
          ref={inputRef}
          type="number"
          min={MIN_NUMBER}
          max={MAX_NUMBER}
          value={guess}
          onChange={handleInputChange}
          disabled={gameState.isGameOver}
          placeholder="?"
          className="game-input"
          aria-describedby="message attempts"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={gameState.isGameOver || !guess.trim()}
          className="game-button"
          aria-label="Submit your guess"
        >
          Guess
        </button>
      </form>

      <div id="message" className={getMessageClass()} aria-live="polite">
        {message}
      </div>

      <div id="attempts" className="game-attempts">
        Attempts: {gameState.attempts}
      </div>

      {gameState.isGameOver && (
        <button onClick={handleRestart} className="restart-button" aria-label="Start a new game">
          🎮 Play Again
        </button>
      )}
    </div>
  )
}

export default App
