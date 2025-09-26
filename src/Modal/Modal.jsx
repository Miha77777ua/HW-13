import React from "react";
import style from "./Modal.module.scss";

export class Modal extends React.Component {
  keyPress = (event) => {
    if (event.key === "Escape") {
      this.props.closeModal(event);
    }
  }

  componentDidMount() {
    this.props.startTimer();
    window.addEventListener("keydown", this.keyPress);
  }

  componentWillUnmount() {
    this.props.stopTimer();
    window.removeEventListener("keydown", this.keyPress);
  }

  render() {
    return (
      <div className={style.backdrop} onClick={this.props.closeModal} id="backdrop">
        <div className={style.modal}>
          <button className={style.modal__close} id="close">x</button>
          <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpreview.redd.it%2Frandom-memes-about-ultrakill-v0-ok0fm3ttlqwc1.jpg%3Fwidth%3D640%26crop%3Dsmart%26auto%3Dwebp%26s%3Deef476ef43d0e52a1aeaaf7747a9443a89e73814&f=1&nofb=1&ipt=bba5d407c3366825064407a0ce9e7aa1d73bcec338027ecb12797ed09f15b62e" alt="" width="300" height="400" />
        </div>
      </div>
    );
  }
}
