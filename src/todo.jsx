import { useState } from "react"
export default function Todo(){
let [todos,setTodos]=useState([]);
let [todo,setTodo]=useState("");

function add(){
   setTodos([...todos,todo]);
   setTodo("");
}
  return(
    <>
    <h1>Todo-List</h1>
    <input placeholder="add task" value={todo} onChange={(e)=>{setTodo(e.target.value)}}></input>
    <button style={{marginLeft:"10px"}} onClick={add}>Add</button>
    <hr></hr>
    <h4>List</h4>
    <br></br>
    <ul>
      {todos.map((todo) =>{
        return <li>{todo}</li>
      })}
    </ul>
    </>
  )
}