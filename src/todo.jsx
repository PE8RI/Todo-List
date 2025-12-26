import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function Todo(){
let [todos,setTodos]=useState([]);
let [todo,setTodo]=useState("");

function add(){
  if (todo.trim() === "") return;

   setTodos([...todos,{task:todo,id:uuidv4(),isDone:false}]);
   setTodo("");
}

function remove(id){
  setTodos(todos.filter((todo)=>{
   return todo.id!==id;
  }))
}

function upperCaseAll(){
    setTodos(todos.map((todo)=>{
      return{
        ...todo,task:todo.task.toUpperCase()
      }
    }))
}

function lowerCaseAll(){
  setTodos(todos.map((todo)=>{
    return{
      ...todo,task:todo.task.toLowerCase()
    }
  }))
}

function upperCaseOne(id){
  setTodos(
    todos.map((todo)=>{
     if(todo.id===id){
      return{
        ...todo,task:todo.task.toUpperCase()
      }  
     }
     else{
      return todo
     }
    })
  )
}

function lowerCaseOne(id){
  setTodos(
    todos.map((todo)=>{
     if(todo.id===id){
      return{
        ...todo,task:todo.task.toLowerCase()
      }  
     }
     else{
      return todo
     }
    })
  )
}

function isDone(id){
  setTodos(
    todos.map((todo)=>{
     if(todo.id===id){
      return{
        ...todo,isDone:true
      }  
     }
     else{
      return todo
     }
    })
  )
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
      {todos.map((item) =>{
        return <li 
        key={item.id}>
         <span style={item.isDone ? {textDecorationLine:"line-through"}:{}}>{item.task}</span>
        &nbsp; &nbsp;
        <button onClick={()=>lowerCaseOne(item.id)}>LowerCase</button>  &nbsp; &nbsp;
        <button onClick={()=>upperCaseOne(item.id)}>UpperCase</button>  &nbsp; &nbsp;
        <button onClick={()=>remove(item.id)}>❌</button> &nbsp; &nbsp;
        <button onClick={()=>isDone(item.id)}>Mark As Done</button>
        <br></br>
        <br></br>
        </li>
        
      })}
    </ul>
    <br></br>
    <br></br>
    <button onClick={upperCaseAll}>UpperCaseAll</button> &nbsp; &nbsp;
    <button onClick={lowerCaseAll}>LowerCaseAll</button> 
    </>
  )
}