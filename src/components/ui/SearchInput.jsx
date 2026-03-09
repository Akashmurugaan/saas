import { Search } from 'lucide-react'

const SearchInput = ({ placeholder = 'Search', onChange }) => {
  return (
    <div className="hidden sm:block">
      <label className="relative block">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-neutral-400">
          <Search className="h-4 w-4" />
        </span>
        <input
          type="text"
          placeholder={placeholder}
          onChange={onChange}
          className="h-10 w-72 rounded-lg border border-neutral-200 bg-white pl-9 pr-3 text-sm shadow-sm outline-none focus:border-neutral-300 focus:ring-2 focus:ring-neutral-200"
        />
      </label>
    </div>
  )
}

export default SearchInput
