import type { ITodo } from '../../interfaces/ITodo'

function Todo({ id, text, category, isCompleted }: ITodo) {
  return (
    <div className="todo">
      <div className="content">
        <p>{text}</p>
        <p className="category">({category})</p>
      </div>
      <div>
        <button className="complete">Completar</button>
        <button className="remove">X</button>
      </div>
    </div>
  )
}

export default Todo