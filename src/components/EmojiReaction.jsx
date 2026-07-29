import { useState } from "react";

function EmojiReaction() {
  const [mood, setMood] = useState("😀 Happy");

  return (
    <div>
      <h2>Emoji Reaction</h2>

      <h3>Current Mood: {mood}</h3>

      <button onClick={() => setMood("😀 Happy")}>
        😀 Happy
      </button>

      <button onClick={() => setMood("😢 Sad")}>
        😢 Sad
      </button>

      <button onClick={() => setMood("😎 Cool")}>
        😎 Cool
      </button>
    </div>
  );
}

export default EmojiReaction;