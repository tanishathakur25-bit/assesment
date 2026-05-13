//Assessment 1:

import { StudentCard } from "./components/StudentCard.jsx";

const title = "Students Data";

function App() {
  return(
    <>

    <h1>{title}</h1>

    <StudentCard name="Tanisha Thakur" course="React" rollnumber={45}/>

    <StudentCard name="Tanu Thakur" course="JavaScript" rollnumber={47}/>

    <StudentCard name="Rinki Devi" course="Software Development" rollnumber={40}/>

    </>
  );
}

export default App;


//Assessment 2:

import { useState } from "react";

function App() {

  const [ count, setCount ] = useState(0);

  const title = "Counter Application";

  //Increment Button:
  function increaseBtn(){

    if(count < 20){
      setCount(count + 5);
    }
  }

  
  //Decrement Button:
  function decreaseBtn(){
    if(count > 0){
      setCount(count - 5);
    }
  }

  //Reset Button:
  function resetBtn(){
    setCount(0);
  }
 

  return(
    <>

    <h1>{title}</h1>

    <p>Count: {count}</p>

    <button onClick={increaseBtn}>
      Increase Btn
    </button>

    <button onClick={decreaseBtn}>
      Decrease Btn
    </button>

    <button onClick={resetBtn}>
      Reset
    </button>

    {
      count >= 20 && <p>Maximum limit exceed </p>
    }

    </>
  );
}

export default App;
