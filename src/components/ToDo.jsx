import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'

export default function ToDo({ task, toggleComplete, deleteTodo }) {
  return (
    <div 
      className='Todo'
      onClick={() => toggleComplete(task.id)} 
    >
      <p className={task.completed ? 'completed' : 'uncompleted'}>
        {task.task}
      </p>

      <div className="todo-actions">

        <FontAwesomeIcon 
          icon={faTrash}
          onClick={(e) => {
            e.stopPropagation()
            // je stop la propagation sinon cliquer sur la poubelle ne delete pas la tache 
            deleteTodo(task.id)
          }}
        />
      </div>
    </div>
  )
}

