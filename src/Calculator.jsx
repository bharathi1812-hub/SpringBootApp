import { useState } from "react";
function Calculator(){
    let [no1,setNo1]=useState(25);
    let [no2,setNo2]=useState(5);
    let [result,setResult]=useState(0);
    function add(){
        let addition = no1+no2;
        setResult(addition);
    }
    function Multiply(){
        let multiply=no1*no2;
        setResult(multiply);
    }
    function Division(){
        let division=no1/no2;
        setResult(division);
    }
    function Subtraction(){
        let subtraction=no1-no2;
        setResult(subtraction);
    }
    function submitForm(event){
        event.preventDefault();
        let input1Value=parseInt(event.target.num1.value);
        let input2Value=parseInt(event.target.num2.value);
        setNo1(input1Value);
        setNo2(input2Value);
        //alert(input1Value);
        //alert(input2Value);
        //alert("form submitted")
        //multiply()
    }
    return(
      <div className="calculator">
        <h2>Calculator(Result:{result})</h2>
        <form onSubmit={submitForm}>
            <input type="number" name="num1" placeholder="No1"/>
            <input type="number" name="num2" placeholder="No2"/>
            <input type="submit" value="Submit"/>
        </form>


        <button onClick={add}>Addition</button>
        <button onClick={Multiply}>Multiply</button>
        <button onClick={Division}>Division</button>
        <button onClick={Subtraction}>Subtraction</button>
      </div>
    );
}
export default Calculator;