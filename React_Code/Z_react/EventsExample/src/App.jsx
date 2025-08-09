import React, { Fragment } from 'react'
let a=10
const App = () => {

  let hello=(e)=>{
    console.log(e.target);
    
    alert("Hi i am Hello function")
  }

  let msg=(user_name)=>{
    alert(`Welcome ${user_name}`)
  }

  return (
    <Fragment>

      <h1>Hello world</h1>
      <p>Lorem ipsum dolor sit amet.</p>
      <button onClick={hello}>click me_1</button> <br /><br />

      <button onClick={()=>hello}>click me_2</button> <br /><br />
      <button onClick={()=>msg("Gajendiran M")}>click me_3</button>

    </Fragment>
  )
}

export default App
//Event in react
/*
div is taking one extra node.
fragment to combine children if it is not taking extea node.
fragment should be write import the fragment.
<> by using the angular bracket

*/
//rafce   --> short cut of component created

/*
                             Event in React

what are events?

Definition: vents are actions or occurrences that happen in a web application like click form submissions mouse movements.

in react events are used to make components interactive by allowing the user to perform actions that trigger changes.

Handling events in react:

event names in react are written in cameLCase(eg.  onClick ,onSubmit)rather than lowercase like in HTML(onclick,onsubmit).

In React events are used to make components nteractive by allowing the user to perform actions that trigger changes.

Handling Events in React :

Event names n react are written in camelCase (e.g. onClick, onSubmit) rather than lowercase like in HTML

define an event handler functionn inside the component

use the event name (Like onClick) to attach the function to a JSX element.

onclick -> triggered when an element is clicked
onChange --> fires when the value of an input changes
onSubmit --> occurs when a form is submitted
onMouseOver --> fires when the mouse hovers over anb element.
onKeyDown --> fires when a key is pressed down
onKeyUp --> fires when a key is released


*/