import type { ITodo } from '../../interfaces/ITodo'

interface ITodoProps extends ITodo {
  removeTodo: (id: number) => void
  completeTodo: (id: number) => void
}

function Todo({ id, text, category, isCompleted, removeTodo, completeTodo }: ITodoProps) {
  return (
    <div className="todo" style={{ textDecoration: isCompleted ? 'line-through' : '' }}>
      <div className="content">
        <p>{text}</p>
        <p className="category">({category})</p>
      </div>
      <div>
        <button className="complete" onClick={() => completeTodo(id)}>Completar</button>
        <button className="remove" onClick={() => removeTodo(id)}>X</button>
      </div>
    </div>
  )
}

export default Todo