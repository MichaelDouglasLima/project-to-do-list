import { useState } from 'react'
import type { ITodo } from './interfaces/ITodo'
import './App.css'
import Todo from './components/Todo/Todo'
import TodoForm from './components/TodoForm/TodoForm'

function App() {
  const [todos, setTodos] = useState<ITodo[]>([
    {
      id: 1,
      text: 'Estudar React',
      category: 'Estudo',
      isCompleted: false
    },
    {
      id: 2,
      text: 'Fazer compras',
      category: 'Pessoal',
      isCompleted: true
    },
    {
      id: 3,
      text: 'Ler um livro',
      category: 'Lazer',
      isCompleted: false
    },
    {
      id: 4,
      text: 'Ir para a academia',
      category: 'Saúde',
      isCompleted: true
    }
  ])

  const addTodo = (text: string, category: string) => {
    const newTodos = [ 
      ...todos,
      {
        id: Math.random() * 10000,
        text,
        category,
        isCompleted: false
      }
    ]

    setTodos(newTodos)
  }

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          id={todo.id}
          text={todo.text}
          category={todo.category}
          isCompleted={todo.isCompleted}
        />
      ))}

      <TodoForm addTodo={addTodo} />
    </div>
  )
}

export default App
