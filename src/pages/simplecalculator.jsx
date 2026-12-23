import {useState} from 'react'

function simplecalculator() {
  const[display,setDisplay]= useState("");

  function handleClick(value){
setDisplay(prev=>prev + value);
  }

  function clearDisplay(){
    setDisplay(" ");
  }

  function calculate(){
try{
  setDisplay(String(eval(display)));
}catch{
  setDisplay("Error");
}
  }
  return (
    <div className='container'>
        <div className="calculator-container">
        <h1>Calculator</h1>
<input type="text"
className="display"
value={display}
readOnly/>
<div className="calculator-btn">
    <button className="btn-number" onClick={()=> handleClick("%")}>%</button>
    <button className="btn-number" onClick={clearDisplay}>C</button>
    <button className="btn-number" onClick={()=>setDisplay(display.slice(0,-1))}>CE </button>
    <button className="btn-icon" onClick={()=> handleClick("/")}>/</button>

    <button className="btn-number" onClick={()=> handleClick("7")}>7</button>
    <button className="btn-number" onClick={()=> handleClick("8")}>8</button>
    <button className="btn-number" onClick={()=> handleClick("9")}> 9 </button>
    <button className="btn-icon" onClick={()=> handleClick("*")}>*</button>
    
    <button className="btn-number"onClick={()=> handleClick("4")}>4</button>
    <button className="btn-number" onClick={()=> handleClick("5")}>5</button>
    <button className="btn-number" onClick={()=> handleClick("6")}> 6 </button>
    <button className="btn-icon" onClick={()=> handleClick("-")}>-</button>

    <button className="btn-number" onClick={()=> handleClick("1")}>1</button>
    <button className="btn-number" onClick={()=> handleClick("2")}>2</button>
    <button className="btn-number" onClick={()=> handleClick("3")}> 3 </button>
    <button className="btn-icon" onClick={()=> handleClick("+")}>+</button>

    <button className="btn-number" onClick={()=> handleClick("00")}>00</button>
    <button className="btn-number" onClick={()=> handleClick("0")}>0</button>
    <button className="btn-number" onClick={()=> handleClick(".")}> . </button>
    <button className="btn-sicon" onClick={calculate}><span>=</span></button>
</div>
    </div>
    </div>
  )
}

export default simplecalculator