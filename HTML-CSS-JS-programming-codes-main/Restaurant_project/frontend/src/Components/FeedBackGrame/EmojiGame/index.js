import {Component} from 'react'

import './index.css'

import NavbarHeading from '../NavBar'

import EmojiCard from '../EmojiCard'

import WinorLoss from '../WinOrLoseCard'

/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
class EmojiGame extends Component {
  state = {
    score: 0,
    totalScore: 0,
    array: [],
    isWinOrLoss: false,
    isDisplay: true,
    resultCal: false,
  }

  
  updateScore = () => {
    this.setState({score: 0})
  }

  UpdateScores = val => {
    const {array, totalScore} = this.state
    const checkingid = array.includes(val)
    const lengtharray = array.length
    if (checkingid) {
      const newTotal = Math.max(totalScore, array.length)
      this.setState({
        totalScore: newTotal,
        isWinOrLoss: true,
        isDisplay: false,
        score: array.length,
        
      })
    } else {
      this.setState(prev => {
        const newArray = [...prev.array, val]
        if (newArray.length >= 12) {
          const newTotal = Math.max(prev.totalScore, newArray.length)
          return {
            array: newArray,
            score: 12,
            totalScore: newTotal,
            isWinOrLoss: true,
            isDisplay: false,
            resultCal: true,
          }
        }
        return {array: newArray, score: prev.score + 1}
      })
    }
  }

  shuffledEmojisList = () => {
    const {emojisListArray} = this.props
    return emojisListArray.sort(() => Math.random() - 0.5)
  }

  RestartGame = () => {
    this.setState({
      score: 0,
      array: [],
      isWinOrLoss: false,
      isDisplay: true,
      resultCal:false,
    })
  }

  render() {
    const {score, totalScore, isWinOrLoss, isDisplay, resultCal} = this.state
    const emojisList = this.shuffledEmojisList()
    return (
      <div>
        <ul>
          {isDisplay && (
            <div className="main_container_EmojiList">
              <ul>
                <NavbarHeading score={score} total={totalScore} />
              </ul>
              <div>
                <ul className="unorderList_EmojiList">
                  {emojisList.map(EmojiItem => (
                    <EmojiCard
                      key={EmojiItem.id}
                      EmojiHeadingUrl={EmojiItem}
                      UpdateScoreWinorLoss={this.UpdateScores}
                    />
                  ))}
                </ul>
              </div>
            </div>
          )}
        </ul>
        <div>
          {isWinOrLoss && (
            <WinorLoss
              resultGame={resultCal}
              score={score}
              restartGame={this.RestartGame}
            />
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
