// import React, { useEffect, useRef, useState } from 'react'
// import Control from './Control'
// import Details from './Details'

// function Player(props) {
//   const audioEl = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);

//   useEffect(() => {
//     if (isPlaying) {
//       audioEl.current.play()
//     } else {
//       audioEl.current.pause()
//     }
//   });

//   const skipSong = (fowards = true) => {
//     if (fowards) {
//       props.setCurrentSongIndex(() => {
//         let temp = props.currentSongIndex;
//         temp++;

//         if (temp > props.songs.length - 1) {
//           temp = 0
//         }

//         return temp;
//       });
//     } else {
//       props.setCurrentSongIndex(() => {
//         let temp = props.currentSongIndex;
//         temp--;

//         if (temp < 0) {
//           temp = props.songs.length - 1;
//         }
//         return temp;

//       });

//     }

//   }
//   return (
//     <div className='player'>
//       <h4>
//         PLAYING NOW
//       </h4>
//       <Details
//         song={props.songs[props.currentSongIndex]}
//       />
//       <Control

//         isPlaying={isPlaying}
//         setIsPlaying={setIsPlaying}
//         skipSong={skipSong}

//       />
//       <audio 
//       className='player__audio'
//         src={props.songs[props.currentSongIndex].src}
//         ref={audioEl}
//         controls
//       ></audio>
//       <p>
//         Next Up:{" "}
//          <span>
//           {props.songs[props.nextSongIndex].title} by {" "}
//           {props.songs[props.nextSongIndex].artist}
//         </span>
//       </p>
//     </div>
//   );
// }

// export default Player
import React, { useEffect, useRef, useState } from 'react';
import Control from './Control';
import Details from './Details';

function Player(props) {
  const audioEl = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Play / Pause control
  useEffect(() => {
    if (!audioEl.current) return;

    if (isPlaying) {
      audioEl.current.play().catch(() => {});
    } else {
      audioEl.current.pause();
    }
  }, [isPlaying]);

  // Auto play when song changes
  useEffect(() => {
    if (!audioEl.current) return;

    if (isPlaying) {
      audioEl.current.play().catch(() => {});
    }
  }, [props.currentSongIndex]);

  // Skip song (next / previous)
  const skipSong = (forwards = true) => {
    props.setCurrentSongIndex((prevIndex) => {
      let newIndex = forwards ? prevIndex + 1 : prevIndex - 1;

      if (newIndex >= props.songs.length) newIndex = 0;
      if (newIndex < 0) newIndex = props.songs.length - 1;

      return newIndex;
    });
  };

  // Safe current & next song
  const currentSong = props.songs?.[props.currentSongIndex];
  const nextSong = props.songs?.[props.NextSongIndex];

  return (
    <div className='player'>
      <h4>PLAYING NOW</h4>

      {currentSong && <Details song={currentSong} />}

      <Control
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        skipSong={skipSong}
      />

      <audio
        className='player__audio'
        src={currentSong?.src}
        ref={audioEl}
        controls
      />

      {nextSong && (
        <p>
          Next Up:{" "}
          <span>
            {nextSong.title} by {nextSong.artist}
          </span>
        </p>
      )}
    </div>
  );
}

export default Player;