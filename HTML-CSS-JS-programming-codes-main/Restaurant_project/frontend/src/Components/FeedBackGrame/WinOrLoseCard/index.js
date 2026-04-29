// Write your code here.
import './index.css'

const WinorLoss = props => {
  const {resultGame, score, restartGame} = props
  const result = resultGame ? 'You Won' : 'You Lose'
  const lostUlr = 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  const winUlr = 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'

  const imageUrlsResult = resultGame ? winUlr : lostUlr
  const reStartGame = () => {
    restartGame()
  }

  return (
    <div className="bg_container">
      <div className="Navbar_container_winorLoss">
        <div className="Image_logo_winorloss">
          <img
            src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
            alt="emoji logo"
          />
          <h1 className="EmojiHEading_winorloss">Emoji Game</h1>
        </div>
      </div>
      <div className="ResultDisplayContainer">
        <div className="ScoreDisplay">
          <h1 className="resultGames">{result}</h1>
          <p className="BestScore">Best Score</p>
          <p className="ScoreCard">{score}/12</p>
          <button
            type="button"
            className="PlayAgainButton"
            onClick={reStartGame}
          >
            Play Again
          </button>
        </div>
        <img
          src={imageUrlsResult}
          alt="win or lose"
          className="image_Result_size"
        />
      </div>
    </div>
  )
}

export default WinorLoss
