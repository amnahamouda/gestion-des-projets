import { useNavigate } from "react-router-dom";

function ChefDashboard(){

const navigate = useNavigate()

const logout=()=>{
navigate("/")
}

return(

<div style={styles.container}>

{/* Sidebar */}

<div style={styles.sidebar}>

<h2 style={styles.logo}>Chef</h2>

<ul style={styles.menu}>

<li onClick={()=>navigate("/chef")}>Dashboard</li>

<li onClick={()=>navigate("/projets")}>Projets</li>

<li onClick={()=>navigate("/taches")}>Tâches</li>

<li onClick={logout}>Logout</li>

</ul>

</div>

{/* Main */}

<div style={styles.main}>

<div style={styles.topbar}>

<h1>Dashboard Chef</h1>

<button style={styles.notificationBtn}>
🔔 Notifications
</button>

</div>

{/* Graph */}

<h2>Statistiques Projets</h2>

<div style={styles.graph}>

<div style={styles.bar1}></div>
<div style={styles.bar2}></div>
<div style={styles.bar3}></div>
<div style={styles.bar4}></div>
<div style={styles.bar5}></div>

</div>

{/* Suivi */}

<h2 style={{marginTop:"40px"}}>Suivi Projets</h2>

<table style={styles.table}>

<thead>

<tr>
<th>Projet</th>
<th>Status</th>
<th>Deadline</th>
</tr>

</thead>

<tbody>

<tr>
<td>Site Web</td>
<td>En cours</td>
<td>20 Juin</td>
</tr>

<tr>
<td>Application</td>
<td>Terminé</td>
<td>10 Juin</td>
</tr>

<tr>
<td>Plateforme</td>
<td>En cours</td>
<td>25 Juin</td>
</tr>

</tbody>

</table>

</div>

</div>

)

}

const styles={

container:{
display:"flex",
height:"100vh",
fontFamily:"Arial"
},

sidebar:{
width:"220px",
background:"#1e293b",
color:"white",
padding:"20px"
},

logo:{
marginBottom:"30px"
},

menu:{
listStyle:"none",
padding:"0"
},

main:{
flex:"1",
padding:"30px",
background:"#f4f6fb"
},

topbar:{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
},

notificationBtn:{
background:"#5b6cff",
color:"white",
border:"none",
padding:"10px 15px",
borderRadius:"6px",
cursor:"pointer"
},

graph:{
display:"flex",
alignItems:"flex-end",
gap:"20px",
height:"200px",
marginTop:"20px"
},

bar1:{width:"40px",height:"120px",background:"#5b6cff"},
bar2:{width:"40px",height:"160px",background:"#5b6cff"},
bar3:{width:"40px",height:"90px",background:"#5b6cff"},
bar4:{width:"40px",height:"180px",background:"#5b6cff"},
bar5:{width:"40px",height:"140px",background:"#5b6cff"},

table:{
width:"100%",
background:"white",
marginTop:"15px",
borderRadius:"10px",
boxShadow:"0 5px 10px rgba(0,0,0,0.1)"
}

}

export default ChefDashboard