import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard(){

const navigate = useNavigate()

const [users,setUsers] = useState([])

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [role,setRole] = useState("")

const addUser=(e)=>{
e.preventDefault()

const newUser={
name,
email,
password,
role
}

setUsers([...users,newUser])

setName("")
setEmail("")
setPassword("")
setRole("")
}

const deleteUser=(index)=>{
const list=[...users]
list.splice(index,1)
setUsers(list)
}

const logout=()=>{
navigate("/")
}

return(

<div style={styles.container}>

<h1>Admin Dashboard</h1>

<button style={styles.logout} onClick={logout}>
Logout
</button>

<form style={styles.form} onSubmit={addUser}>

<h2>Créer un utilisateur</h2>

<input
style={styles.input}
placeholder="Nom"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

<input
style={styles.input}
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
style={styles.input}
type="password"
placeholder="Mot de passe"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<select
style={styles.input}
value={role}
onChange={(e)=>setRole(e.target.value)}
required
>

<option value="">Choisir rôle</option>
<option value="chef">Chef</option>
<option value="employeur">Employeur</option>

</select>

<button style={styles.button}>
Ajouter utilisateur
</button>

</form>

<h2>Liste des utilisateurs</h2>

<table style={styles.table}>

<thead>

<tr>
<th>Nom</th>
<th>Email</th>
<th>Role</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{users.map((user,index)=>(

<tr key={index}>

<td>{user.name}</td>
<td>{user.email}</td>
<td>{user.role}</td>

<td>

<button
style={styles.delete}
onClick={()=>deleteUser(index)}
>

Supprimer

</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

const styles={

container:{
padding:"30px",
background:"#f4f6fb",
minHeight:"100vh",
fontFamily:"Arial"
},

logout:{
background:"#ff4d4f",
color:"white",
border:"none",
padding:"10px 15px",
borderRadius:"6px",
cursor:"pointer",
marginBottom:"20px"
},

form:{
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)",
marginBottom:"30px",
maxWidth:"400px"
},

input:{
width:"100%",
padding:"10px",
margin:"10px 0",
borderRadius:"6px",
border:"1px solid #ddd"
},

button:{
background:"#5b6cff",
color:"white",
border:"none",
padding:"10px",
borderRadius:"6px",
cursor:"pointer",
width:"100%"
},

table:{
width:"100%",
background:"white",
borderRadius:"10px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
},

delete:{
background:"#2c71f0",
color:"white",
border:"none",
padding:"6px 10px",
borderRadius:"5px",
cursor:"pointer"
}

}

export default AdminDashboard
