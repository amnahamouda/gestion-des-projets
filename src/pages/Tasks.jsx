import { useState } from "react"

function Tasks(){

const [tasks,setTasks] = useState([])
const [title,setTitle] = useState("")

function addTask(){

const newTask={
id:tasks.length+1,
title:title
}

setTasks([...tasks,newTask])
setTitle("")

}

return(

<div>

<h1>Tasks</h1>

<input
placeholder="Task"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<button onClick={addTask}>Add</button>

<table>

<thead>
<tr>
<th>ID</th>
<th>Task</th>
</tr>
</thead>

<tbody>

{tasks.map(task => (

<tr key={task.id}>
<td>{task.id}</td>
<td>{task.title}</td>
</tr>

))}

</tbody>

</table>

</div>

)

}

export default Tasks