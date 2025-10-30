import cardData from "./char-cards.js";
import "./char-cards.css";

export default function CharCards() {
  return (
    <section id="character-cards">
      {cardData.map((char, index) => (
        <div key={index} className="card">
          <div className="image-container">
            <img src={char.imageUrl} alt={char.name} />
            <div className="card-titles">
              <h3>{char.name}</h3>
              {char.nickName && <h4>{char.nickName}</h4>}
            </div>
          </div>
          <p className="card-background">{char.background}</p>
        </div>
      ))}
    </section>
  );
}