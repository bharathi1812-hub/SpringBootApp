import { useState } from "react";
function Counter(){
    //to create state variable we need to call useState function
    //and pass default value to the function
    //useState function returns 2 values,1st value is the
    //and 2nd value is function to change the variable
    //remember u can not modify state variable, it is immutable
    //to change variable u have to replace it not modify.
    //below code creates a state variable with name specialCount
    //and also creates a function to replace specialCount Variable
    //the function is setSpecialCount, you pass 2 initial value
    let [specialCount,setSpecialCount]=useState(0);
    let count=0;
    function increase(){
        count=count+1;
        console.log(count);
    }
    function specialIncrease(){
        setSpecialCount(specialCount+1);//to change the state variable (not like specialCount+=1)
    }
    function specialDecrease(){
        setSpecialCount(specialCount-1);
    }
    function reset(){
        setSpecialCount(0);
    }
    return(
        <div className="Counter">
            <h1>{count}</h1>
            <h2>Special count={specialCount}</h2>
            <h2>I'm a counter</h2>
            <button onClick={increase} >Increase</button>
            <button onClick={specialIncrease}>Special Increase</button>
            <button onClick={reset}>Reset</button>
            <button onClick={specialDecrease}>Special Decrease</button>
        </div>
    );
}
export default Counter;