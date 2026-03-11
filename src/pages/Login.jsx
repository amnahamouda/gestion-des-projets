import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [role,setRole] = useState("")

const handleLogin=(e)=>{
e.preventDefault()

if(password===""){
alert("Mot de passe obligatoire")
return
}

if(role==="chef"){
navigate("/chef")
}

if(role==="admin"){
navigate("/admin")
}

if(role==="employeur"){
navigate("/employeur")
}

}

return(

<div style={styles.container}>

<form style={styles.card} onSubmit={handleLogin}>

<h2 style={styles.title}>Connexion</h2>

<input
style={styles.input}
type="email"
placeholder="Email"
required
onChange={(e)=>setEmail(e.target.value)}
/>

<input
style={styles.input}
type="password"
placeholder="Mot de passe"
required
onChange={(e)=>setPassword(e.target.value)}
/>

<select
style={styles.input}
required
onChange={(e)=>setRole(e.target.value)}
>

<option value="">Choisir rôle</option>
<option value="admin">Admin</option>
<option value="chef">Chef</option>
<option value="employeur">Employeur</option>

</select>

<button style={styles.button}>
Se connecter
</button>

<p
style={styles.forgot}
onClick={()=>navigate("/forgot")}
>
Mot de passe oublié ?
</p>

</form>

</div>

)

}

const styles={

container:{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"#f2f5f9"
},

card:{
background:"white",
padding:"40px",
width:"350px",
borderRadius:"15px",
boxShadow:"0 10px 25px rgba(0,0,0,0.1)",
textAlign:"center"
},

title:{
marginBottom:"25px"
},

input:{
width:"100%",
padding:"12px",
margin:"10px 0",
borderRadius:"8px",
border:"1px solid #ddd"
},

button:{
width:"100%",
padding:"12px",
border:"none",
borderRadius:"8px",
background:"linear-gradient(90deg,#5b6cff,#4fd1c5)",
color:"white",
fontWeight:"bold",
cursor:"pointer"
},

forgot:{
marginTop:"15px",
color:"#5b6cff",
cursor:"pointer"
}

}

export default Login