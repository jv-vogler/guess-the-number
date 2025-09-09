export class GuessTheNumberGame {
  private secret: number
  public attempts: number
  public isGameOver: boolean
  private maxNumber: number

  constructor(maxNumber = 10) {
    this.maxNumber = maxNumber
    this.secret = Math.floor(Math.random() * maxNumber) + 1
    this.attempts = 0
    this.isGameOver = false
  }

  guess(num: number): string {
    if (this.isGameOver) return 'Game is already over.'

    this.attempts++

    if (num < this.secret) return 'Too low!'
    if (num > this.secret) return 'Too high!'

    this.isGameOver = true
    return `Correct! You guessed it in ${this.attempts} attempts.`
  }

  restart() {
    this.secret = Math.floor(Math.random() * this.maxNumber) + 1
    this.attempts = 0
    this.isGameOver = false
  }
}
