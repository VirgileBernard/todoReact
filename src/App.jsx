import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import { useState } from "react"

import Dashboard from "./pages/Dashboard"
import AddToDo from "./pages/AddToDo"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"

export default function App() {
  const [todos, setTodos] = useState([])

  const addToDo = (todo) => {
    setTodos(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        task: todo,
        completed: false,
        isEditing: false
      }
    ])
  }

  const toggleComplete = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteToDo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }


  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Dashboard</Link>
        <Link to="/add">Ajouter une tâche</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route 
          path="/" 
          element={
            <Dashboard 
              todos={todos}
              toggleComplete={toggleComplete}
              deleteToDo={deleteToDo}
            />
          } 
        />

        <Route 
          path="/add" 
          element={<AddToDo addToDo={addToDo} />} 
        />

        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}
