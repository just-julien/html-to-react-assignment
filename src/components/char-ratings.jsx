import characterRatings from "./char-ratings.js"; // this imports your data array
import "./char-ratings.css";

export default function CharRatings() {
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
          {characterRatings.map((char, index) => (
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