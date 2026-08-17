import { useEffect, useState } from "react";
import Player from "./components/Player";



function App() {
  const [songs] = useState([
    {
      title: "Titaliyaan",
      artist: "Hardy Sandhu",
      img_src: "./images/titaliya.jpg",
      src: "./songs/Titliaan Warga.mp3"
    },
    {
      title: "Care Ni Kerda",
      artist: "Yo Yo Honey Singh",
      img_src: "./images/care-ni-karda.jpg",
      src: "./songs/Care Ni Kerda.mp3"
    }
  ])
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [NextSongIndex, setNextSongIndex] = useState(0);

  useEffect(() => {
    setNextSongIndex(() => {
      if (currentSongIndex + 1 > songs.length - 1) {
        return 0
      } else{
        return currentSongIndex + 1
      }
    })

  }, [ currentSongIndex,songs.length])
  return (
    <div className="App">
      <Player
      currentSongIndex={currentSongIndex}
      setCurrentSongIndex={setCurrentSongIndex}
      NextSongIndex={NextSongIndex}
      songs={songs}
      />
    </div>
  );
}

export default App;
