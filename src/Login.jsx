function Login(){
    let loginMsg="Plz Login Here";
    let loginTimes=5;
    function doLogin(){
        alert("Wait a minute to logged in")
    }
    return(

        <div className="login">
            <h3>{loginMsg}( Max Limit: {loginTimes})</h3>
       
            <input type="text" placeholder="Enter UserName" className="input-field"/>
            <input type="password" placeholder="Enter Password"className="input-field"/>
            <button onClick={doLogin}>Submit</button>
        </div>
    );
}
export default Login;