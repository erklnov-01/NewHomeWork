import Counter from "./components/Counter";
import LikeButton from "./components/LikeButton";
import ChangeName from "./components/ChangeName";
import Light from "./components/Light";
import Login from "./components/Login";
import EmojiReaction from "./components/EmojiReaction";
import ChangeColor from "./components/ChangeColor";
import Grade from "./components/Grade";

function App() {
  return (
    <div>
      <h1>React</h1>

      <Counter />
      <hr />

      <LikeButton />
      <hr />

      <ChangeName />
      <hr />

      <Light />
      <hr />

      <Login />
      <hr />

      <EmojiReaction />
      <hr />

      <ChangeColor />
      <hr />

      <Grade />
    </div>
  );
}

export default App;