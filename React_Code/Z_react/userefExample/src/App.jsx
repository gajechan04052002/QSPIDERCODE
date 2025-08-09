import React from 'react'
import { useRef } from 'react';
import { useState } from 'react';

const App = () => {
  let [count, setcount] = useState(0)
    let num = useRef(0);
 let increase = () => {
    setcount(count + 1)
    num.current =num.current +5 *9
    console.log(num.current);
   
  }


 let headingref=useRef()
  let changecolor=()=>{
   headingref.current.style.backgroundColor ="yellow";
   headingref.current.style.color="Black"
   headingref.current.style.textShadow="3px 3px 3px red"
    }

let videoref=useRef()

let videoply=()=>{
  videoref.current.play()
}
let videops = () => {
  videoref.current.pause()
};

  return (
    <div>
      <h1>UseRef Example</h1>

      <button>
        <h3>count is : {count} </h3>
      </button>
      <button>
        <h3> Num is :{num.current}</h3>
      </button>
      <br />
      <button onClick={increase}>Increment</button>

      <div className="change" ref={headingref}><p>Dheeran</p></div>
      <button onClick={changecolor}>ChangeColor</button><br />

      <video src="https://videos.pexels.com/video-files/5052676/5052676-sd_640_360_30fps.mp4" height="200px" controls ref={videoref}></video>
      <br /><button onClick={videoply}>Play</button><button onClick={videops}>Pause</button>
   
    </div>
  );
}

export default App