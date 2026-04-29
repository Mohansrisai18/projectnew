// Write your code here.
import './index.css'

const NavbarHeading = props => {
  const {score, total} = props
  return (
    <div className="Navbar_container">
      <div className="Image_logo">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="EmojiHEading">Emoji Game</h1>
      </div>
      <div className="NavBar_ScoreCards">
        <p className="NavBar_Score">Score: {score}</p>
        <p className="NavBar_total_Score">Top Score: {total}</p>
      </div>
    </div>
  )
}
export default NavbarHeading
