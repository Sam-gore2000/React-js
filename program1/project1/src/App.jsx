import { useState } from 'react';
import './App.css';
import Challenge from './Pages/Challenge';
import Registration from './Pages/Registration';
import UseEffect from './Pages/UseEffect';
import UseReducer from './useReducer/UseReducer';
import LiftState from './LiftState/LiftState';
import Memo from './Memo/Memo';
import UseReducerPractice from './useReducer/useReducerPractice';

function App() {
  const [toggle, setToggle] = useState(false);

  const off = {
    backgroundColor: "red",
    color: "white",
    left: '0',
    // top: "",
  };

  const on = {
    backgroundColor: "green",
    color: "white",
    right: '0',
    // top: "50%",
  };

  return (
    <>
   
    {/* <Challenge/> */}
    {/* <Registration/> */}
    {/* <UseEffect/> */}
    <UseReducer/>
    {/* <LiftState/> */}
    {/* <Memo/> */}
    {/* <UseReducerPractice/> */}
     </>
  );
}

export default App;
