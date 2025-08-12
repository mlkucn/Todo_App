import { useState } from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate'
import './css/todo.css'
import TodoList from './components/TodoList'

function App() {
  const [todos , setTodos] = useState([]);
 
  const createTodo = (newTodo) => {
    setTodos([...todos , newTodo]) ;
    //  ...todos = içine array dizini oluşturmak için içini açmak için ve yeni liste eklemek için kullanıyorum  
  }
 
  

  const removeTodo = (todoId) => {
      setTodos([...todos.filter((todo) => todo.id!==todoId)]); //todo silme fonksiyonu
    
  }

  const updateTodo = (newTodo) =>{ 
    // güncellenen todonun yeni halinin kaydı
    const updatedTodos =  todos.map((todo) => {
      if(todo.id !== newTodo.id){
        return todo;
      }
      return newTodo;
    })

    setTodos([...updatedTodos]);
    
  }

  console.log(todos);
 
  return (
 <div className='App'>
  <div className='todo-jsx'>
    <TodoCreate onCreateTodo = {createTodo}/>
    <TodoList todos={todos} onRemoveTodo= {removeTodo} 
    onUpdateTodo ={updateTodo} />
  </div>
 
 </div>
     
  )
}
 
export default App
