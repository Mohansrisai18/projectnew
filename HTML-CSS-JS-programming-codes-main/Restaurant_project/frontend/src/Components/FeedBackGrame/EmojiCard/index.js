// Write your code here.

import './index.css'

const EmojiCard = props => {
  const {EmojiHeadingUrl, UpdateScoreWinorLoss} = props
  const {emojiName, emojiUrl, id} = EmojiHeadingUrl

  const CheckWinorLoss = () => {
    UpdateScoreWinorLoss(id)
  }
  return (
    <li className="list_Emoji">
      <div className="EmojiBackground">
        <button
          type="button"
          className="button_in_EmojiCard"
          onClick={CheckWinorLoss}
        >
          <img src={emojiUrl} alt={emojiName} />
        </button>
      </div>
    </li>
  )
}

export default EmojiCard
