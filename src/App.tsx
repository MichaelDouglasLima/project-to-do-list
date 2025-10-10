import { useState } from 'react'
import './App.css'

import type { ITodo } from './interfaces/ITodo'
import Todo from './components/Todo/Todo'
import TodoForm from './components/TodoForm/TodoForm'
import Search from './components/Search/Search'
import Filter from './components/Filter/Filter'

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

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('Ascending')

  const removeTodo = (id: number) => {
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)
  }

  const completeTodo = (id: number) => {
    const newTodos = [...todos]
    newTodos.map((todo) => todo.id === id ? todo.isCompleted = !todo.isCompleted : todo)

    setTodos(newTodos)
  }

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>
      <div className="todo_list">
        <Search search={search} setSearch={setSearch} />
        <Filter filter={filter} setFilter={setFilter} setSort={setSort} />
        {todos
          .filter((todo) => filter === 'All' ? true : filter === 'Completed' ? todo.isCompleted : !todo.isCompleted)
          .filter((todo) => todo.text.toLowerCase().includes(search.toLowerCase())
          )
          .sort(
            (a, b) => {
              if (sort === 'Ascending') {
                return a.text.localeCompare(b.text)
              } else {
                return b.text.localeCompare(a.text)
              }
            })
          .map((todo) => (
            <Todo
              key={todo.id}
              id={todo.id}
              text={todo.text}
              category={todo.category}
              isCompleted={todo.isCompleted}
              removeTodo={removeTodo}
              completeTodo={completeTodo}
            />
          ))
        }
      </div>
      <TodoForm addTodo={addTodo} />
    </div>
  )
}

export default App
