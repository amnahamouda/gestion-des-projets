import { useNavigate } from "react-router-dom";

function ForgotPassword(){

const navigate = useNavigate()

return(

<div style={styles.container}>

<div style={styles.card}>

<h2 style={styles.title}>Mot de passe oublié</h2>

<p style={styles.text}>
Veuillez contacter l'administrateur pour réinitialiser votre mot de passe.
</p>

<button
style={styles.button}
onClick={()=>navigate("/")}

>
Retour Login
</button>

</div>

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
marginBottom:"20px"
},

text:{
color:"#555",
marginBottom:"20px"
},

button:{
padding:"12px",
border:"none",
borderRadius:"8px",
background:"linear-gradient(90deg,#5b6cff,#4fd1c5)",
color:"white",
cursor:"pointer"
}

}

export default ForgotPassword