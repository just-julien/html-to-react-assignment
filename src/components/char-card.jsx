import React, { Component } from "react";
import "./char-cards.css";

class CharCard extends Component {
  render() {
    const { name, nickName, imageUrl, background } = this.props;
    return (
      <div className="card">
        <div className="image-container">
          <img src={imageUrl} alt={name} />
          <div className="card-titles">
            <h3>{name}</h3>
            {nickName && <h4>{nickName}</h4>}
          </div>
        </div>
        <p className="card-background">{background}</p>
      </div>
    );
  }
}

export default CharCard;