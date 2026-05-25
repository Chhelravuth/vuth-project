import { useStore } from '../hooks/useStore.jsx'

const ageOptions = [
  { label: 'គ្រប់វ័យ', value: '' },
  { label: 'Kids', value: 'Kids' },
  { label: 'Teens', value: 'Teens' },
  { label: 'Adults', value: 'Adults' },
]

const categoryOptions = ['', 'អាវយឺត', 'អាវធំ', 'ខោ', 'រ៉ូប', 'សំពត់', 'ឈុតកីឡា']

export default function SearchFilterBar() {
  const { state, dispatch } = useStore()

  return (
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
      <input
        type="text"
        placeholder="ស្វែងរកផលិតផល..."
        className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-indigo-200 focus:ring"
        value={state.filters.search}
        onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })}
      />
      <select
        className="rounded-lg border border-slate-300 px-3 py-2"
        value={state.filters.ageCategory}
        onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { ageCategory: e.target.value } })}
      >
        {ageOptions.map((option) => (
          <option key={option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <select
        className="rounded-lg border border-slate-300 px-3 py-2"
        value={state.filters.category}
        onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { category: e.target.value } })}
      >
        <option value="">ប្រភេទទាំងអស់</option>
        {categoryOptions
          .filter(Boolean)
          .map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
      </select>
    </div>
  )
}
