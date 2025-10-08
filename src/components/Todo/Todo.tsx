import type { ITodo } from '../../interfaces/ITodo'

function Todo({ id, text, category, isCompleted }: ITodo) {
  return (
    <div key={id} className="todo">
      <div className="content">
        <p>{text}</p>
        <p className="category">({category})</p>
      </div>
      <div>
        <button>Completar</button>
        <button>X</button>
      </div>
    </div>
  )
}

export default Todo