import { useState } from "react";

function Projects(){

const [projectName,setProjectName] = useState("");
const [projects,setProjects] = useState([]);

const createProject = () => {

if(projectName === "") return;

setProjects([...projects, projectName]);

setProjectName("");

}

return(

<div>

<h2>Projects</h2>

<input
type="text"
placeholder="Project name"
value={projectName}
onChange={(e)=>setProjectName(e.target.value)}
/>

<button onClick={createProject}>
Create Project
</button>

<ul>

{projects.map((p,index)=>(
<li key={index}>{p}</li>
))}

</ul>

</div>

)

}

export default Projects