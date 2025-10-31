import characterRatings from "./char-ratings.js";
import "./char-ratings.css";

export default function CharRatings() {
  const topCharacters = [...characterRatings]
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 5);

  return (
    <section id="character-ratings">
      <h4>Top Characters</h4>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Skillset</th>
            <th>Votes</th>
          </tr>
        </thead>
        <tbody>
          {topCharacters.map((char, index) => (
            <tr key={index} className={index % 2 === 0 ? "dark" : "light"}>
              <td>{char.name}</td>
              <td>{char.skillset.join(", ")}</td>
              <td>{char.votes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}