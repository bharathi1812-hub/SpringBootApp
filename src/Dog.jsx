import { useState } from "react";
import axios from "axios";
const URL="https://dog.ceo/api/breeds/image/random";
function Dog(){
    let[data,setData]=useState({})//empty object
    function getDog(){
        axios.get(URL).then(
            function(response){
            setData(response.data);
        }
    )
    }
    return(
        <div>
            <h3>Hello Doggy</h3>
            <button onClick={getDog}>Get dog info</button>
            <img src={data.message}/>
        </div>
    );
}
export default Dog;