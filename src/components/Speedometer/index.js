// Write your code here
import './index.css'
import {Component} from 'react'

class Speedometer extends Component {
  state = {speed: 0}

  accelerate = () => {
    const {speed} = this.state
    if (speed < 200) {
      this.setState(e => ({speed: e.speed + 10}))
    }
  }

  break = () => {
    const {speed} = this.state
    if (speed > 0) {
      this.setState(e => ({speed: e.speed - 10}))
    }
  }

  render() {
    const {speed} = this.state
    return (
      <div className="con">
        <h1 className="head">SPEEDOMETER</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="speedometer"
          className="img"
        />
        <h4 className="head1">Speed is {speed}mph</h4>
        <p className="para">Min Limit is 0mph, Max Limit is 200mph</p>
        <div className="con1">
          <button className="but" type="button" onClick={this.accelerate}>
            Accelerate
          </button>
          <button className="but1" type="button" onClick={this.break}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer
