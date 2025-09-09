import { GuessTheNumberGame } from '../../game.ts'
import readline from 'readline-sync'

const game = new GuessTheNumberGame()

console.log("🎯 Welcome to 'Guess the Number'!")

while (!game.isGameOver) {
  const input = readline.question('Enter your guess (1-10): ')
  const guess = parseInt(input)

  if (isNaN(guess)) {
    console.log('Please enter a valid number.')
    continue
  }

  const result = game.guess(guess)
  console.log(result)
}

console.log('Thanks for playing!')
