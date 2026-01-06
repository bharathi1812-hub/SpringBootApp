import { useState } from "react";
import axios from "axios";
const URL="https://api.nationalize.io/?name=";
function Nationality(){
    let[data,setData]=useState({})//empty object
    function getData(event){
        event.preventDefault();
        let studentnameValue=event.target.studentname.value;
        axios.get(URL+studentnameValue).then(
            function(response){
            setData(response.data);
            console.log(response.data)
        }
    )
    }
    return(
        <div>
           <form onSubmit={getData}>
            <input name="studentname"/>
            <input type="submit" value ="getnationality"/>
           </form>
         
         <h1>{data?.country?.[0]?.country_id}</h1>

        </div>
    );
}
export default Nationality;