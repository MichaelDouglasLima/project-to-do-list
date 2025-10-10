interface IFilterProps {
  filter: string
  setFilter: (filter: string) => void
  setSort: (sort: string) => void
}

function Filter({ filter, setFilter, setSort }: IFilterProps) {
  return (
    <div className="filter">
      <h2>Filtrar:</h2>
      <div className="filter_options">
        <div>
          <p>Status</p>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">Todas</option>
            <option value="Completed">Completados</option>
            <option value="Incompleted">Incompletos</option>
          </select>
        </div>
        <div>
          <p>Ordem alfabética</p>
          <button onClick={() => setSort('Ascending')}>Crescente</button>
          <button onClick={() => setSort('Descending')}>Decrescente</button>
        </div>
      </div>
    </div>
  )
}

export default Filter