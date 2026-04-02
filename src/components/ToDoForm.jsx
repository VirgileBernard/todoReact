import { useState } from 'react'

export default function ToDoForm({addToDo}) {

    const [value, setValue] = useState("")
    const handleSubmit = e => {
        e.preventDefault()

        addToDo(value)
        setValue("")
    }

  return (
    <form 
    className="TodoForm"
    onSubmit={handleSubmit}>
    <input
    className='todo-input'
        type="text"
        placeholder='Ajouter une tâche...'
        value={value}
        onChange={e => {
            setValue(e.target.value)
        }}
    />

    <button
    type="submit"
    className='todo-btn'
    disabled={!value.trim()}>
        Ajouter
        </button>
</form>

  )
}
