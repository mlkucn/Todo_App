import React from 'react'
import Todo from './Todo'

function TodoList({todos,onRemoveTodo,onUpdateTodo}) {

  return (
    <div style={{width: '100%', marginTop:'50px'}}>
    {
      todos && todos.map((todo) => ( //todonun içi doluysa dön
         <Todo  key={todo.id} todo = {todo} remove={onRemoveTodo} onUpdateTodo={onUpdateTodo} />
      ))
    }
   
  </div>
  )
}

export default TodoList