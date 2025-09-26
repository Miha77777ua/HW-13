import React from "react";
import { Modal } from "./Modal/Modal";
import style from "./App.module.scss";

class App extends React.Component {
  state = {
    time: 0,
    startTime: Date.now(),
    isModalOpen: false,
  }

  startTimer = () => {
    const prevTime = this.state.time;

    this.setState({
      startTime: Date.now(),
    })

    this.timer = setInterval(() => {
      this.setState({
        time: Number((prevTime + (Date.now() - this.state.startTime) / 1000).toFixed(3)),
      })
    }, 10)
  }

  toggleModal = (ev) => {
    if (["open", "close", "backdrop"].includes(ev.target.id) || ev.type === "keydown") {
      this.setState((prev) => ({
        isModalOpen: !prev.isModalOpen,
      }));
    }
  }

  stopTimer = () => {
    clearInterval(this.timer);
  }

  render() {
    return (
      <>
        <p className={style.time}>Time: {this.state.time}s</p>
        <button className={style.open} onClick={this.toggleModal} id="open">Open Modal</button>
        {
          this.state.isModalOpen
            ? <Modal
              startTimer={this.startTimer}
              stopTimer={this.stopTimer}
              closeModal={this.toggleModal}
            />
            : undefined
        }
      </>
    );
  }
}

export default App;
