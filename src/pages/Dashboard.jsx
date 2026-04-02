import { useState } from "react"
import ToDo from "../components/ToDo"
// import EditToDoForm from "../components/EditToDoForm"

export default function Dashboard({ 
  todos, 
  toggleComplete, 
  deleteToDo,
}) {

  // --- Filtres + Search ---
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  // --- Compteurs ---
  const total = todos.length
  const completed = todos.filter(t => t.completed).length
  const open = total - completed

  // --- Filtrage + Recherche ---
  const filteredTodos = todos
    .filter(todo => {
      if (filter === "all") return true
      if (filter === "completed") return todo.completed
      if (filter === "open") return !todo.completed
    })
    .filter(todo =>
      todo.task.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div className="content">
      <h1>berniToDoList</h1>

        {/* compteurs */}
      <div className="todo-stats">
        <p>Total : {total}</p>
        <p>Ouvertes : {open}</p>
        <p>Terminées : {completed}</p>
      </div>

      {/* filtres */}
      <div className="todo-filters">
        <button 
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Toutes
        </button>

        <button 
          className={filter === "open" ? "active" : ""}
          onClick={() => setFilter("open")}
        >
          Ouvertes
        </button>

        <button 
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Terminées
        </button>
      </div>

      {/* searchbar */}
      <input
        type="text"
        className="todo-search"
        placeholder="Chercher une tache..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* todo list */}
{filteredTodos.length === 0 ? (
  <p className="aucune-tache">Aucune tâche</p>
) : (
  filteredTodos.map(todo => (
    <ToDo
      key={todo.id}
      task={todo}
      toggleComplete={toggleComplete}
      deleteTodo={deleteToDo}
    />
  ))
)}

    </div>
  )
}
