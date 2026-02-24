import {React , useState}  from 'react'


const Registration = () => {
    
  const btnSubmitClick = () => {
    
    alert("Registration successful!")
  }
  const btnResetClick = () => {
  setUsername("");
  setPassword("");
  setEmail("");
  setStatus("not valid");
    alert("Registration reset!")
  }

  const validateUsername  = () => {
   if(username.length >= 8){
    setStatus("valid");
   }
   else{
    setStatus("invalid");
   }
  }

const [status , setStatus] = useState("not valid");
const [username , setUsername] = useState("");
const [password , setPassword] = useState("");
const [email , setEmail] = useState("");


  return (
    <div>
        

      
      <table border="2">
        <tr>
            <td><h5>Registration Form</h5></td>
        </tr>
         <tr>
            <td>
                <input type="text" placeholder="Enter your username" width="150px" 
                value={username}
                onChange={(e) => { setUsername(e.target.value);
                    validateUsername();
                }}
                
                />

            </td>
        </tr>
         <tr>
            <td>
                <input type="password" placeholder="Create your password" width="150px"  
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                
            </td>
             
        </tr>
        <tr>
            <td>
                <input type="text" placeholder="Enter your email id" width="150px"   />
                onChange={(e) => setEmail(e.target.value)}
            </td>
        </tr>  
         <tr>
            <td>
               <button  onClick={btnSubmitClick} disabled={status != "valid"}>Submit</button>&nbsp;
               <button  onClick={btnResetClick} >Reset</button>
            </td>
        </tr>



        <tr>
            <td><h3>{username}</h3></td>
        </tr>

      </table>
    </div>
  )
}

export default Registration
