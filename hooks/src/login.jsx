import { useState } from "react";

const Login = () => {
  const [username, setUsername ] = useState("");
   const [password, setPassword ] = useState("");
   const handleSubmit = (e) =>{
    e.preventDefault();
    const loginDataPacket = {
        username : username,
        password : password
    };
    console.log(loginDataPacket);
    setUsername("");
    setPassword("");
   };
   return(
    <>
<form  onSubmit={handleSubmit}>
  <input 
  type="text" 
   name="username" 
   placeholder="Enter Username"
   value={username} 
   onChange={(e) => setUsername(e.target.value)} 
   />
  <input
   type="password"
    name="password" 
    placeholder="Enter Password" 
    value={password} 
    onChange={(e) => setPassword(e.target.value)} 
    />
  <button type="submit">
    Login
    </button>
</form>
    </>
   );
};

export default Login;