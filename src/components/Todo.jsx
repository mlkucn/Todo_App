import React, { useState } from 'react'
import { IoMdRemoveCircle } from "react-icons/io";
import { MdEditDocument } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";


function Todo({todo, remove,onUpdateTodo}) {

  const {id, content} = todo;

  const [editable, setEditable] = useState(false);
  const [editTodo, setEditTodo] = useState(content);

  const removeTodo = ()=>{
    remove(id);
  }
  
  const updateTodo = () =>{
    const request = {
      id : id, // aynı id değerin güncel hali
      content: editTodo // yeni düzeltilen todo
    }
    onUpdateTodo(request);
    setEditable(false); // icon eski düzenle ikonu olur

  }
  return (
    <div  className='main' >

        <div >

          {
            editable ? <input  value={editTodo} onChange={(e) => setEditTodo(e.target.value)} 
            style={{width: '300px'}}
            className='todo-input' type="text" /> :
            content
        }
           
        </div>
       
        
        <div >
            <IoMdRemoveCircle className='todo-icons' onClick={removeTodo}/>
            {
              editable ?  <FaCircleCheck  className='todo-icons' onClick={updateTodo}
               /> : <MdEditDocument className='todo-icons'  onClick={() => setEditable (true)} />
            }

           
           
        </div>
        
        
       
    </div>
  )
}

export default Todo