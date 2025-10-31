import React from "react";
import cardData from "./char-cards.js";
import CharCard from "./char-card";

export default function CharCards() {
  return (
    <section id="character-cards">
      {cardData.map((char, index) => (
        <CharCard
          key={index}
          name={char.name}
          nickName={char.nickName}
          imageUrl={char.imageUrl}
          background={char.background}
        />
      ))}
    </section>
  );
}