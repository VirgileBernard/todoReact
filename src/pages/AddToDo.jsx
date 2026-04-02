import { useNavigate } from "react-router-dom"
import ToDoForm from "../components/ToDoForm"

export default function AddToDo({ addToDo }) {
  const navigate = useNavigate()

  const handleAdd = (task) => {
    addToDo(task)
    navigate("/") // redirection vers dashboard
  }

  return (
    <div className="content">
      <h1>Ajouter une tâche</h1>
      <ToDoForm addToDo={handleAdd} />
    </div>
  )
}
