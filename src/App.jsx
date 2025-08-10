import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer";
import "./App.css";
import { useState } from "react";

const App = () => {
  let [displayVal, setDisplayVal] = useState("");

  function onBtnClick(evt) {
    let btnName = evt.target.innerText;
    if (btnName === "C") {
      let newDisplayVal = "";
      setDisplayVal(newDisplayVal);
    } else if (btnName === "=") {
      let result = eval(displayVal);
      setDisplayVal(result);
    } else {
      let newDisplayVal = displayVal + btnName;
      setDisplayVal(newDisplayVal);
    }
  }
  return (
    <div className="calculator">
      <Display displayVal={displayVal}></Display>
      <ButtonsContainer onBtnClick={onBtnClick}></ButtonsContainer>
    </div>
  );
};

export default App;
