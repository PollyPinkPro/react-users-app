type FilterBarProps = {
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
}

export default function FilterBar({
  search,
  setSearch
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Sök users..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />
    </div>
  )
}