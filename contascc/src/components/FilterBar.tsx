import { Search, Filter, X } from 'lucide-react'
import type { FilterOptions } from '../hooks/useFilteredTransactions'
import { TRANSACTION_TYPES, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../types'

interface FilterBarProps {
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
}

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const categories =
    filters.type === 'INCOME'
      ? INCOME_CATEGORIES
      : filters.type === 'EXPENSE'
        ? EXPENSE_CATEGORIES
        : { ...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES }

  const handleReset = () => {
    onFiltersChange({
      searchQuery: '',
      type: null,
      category: null,
      startDate: undefined,
      endDate: undefined,
    })
  }

  const hasActiveFilters =
    filters.searchQuery ||
    filters.type ||
    filters.category ||
    filters.startDate ||
    filters.endDate

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg border border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-700">
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filtros</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
            Limpar
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Buscar</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Descrição ou categoria..."
              value={filters.searchQuery}
              onChange={e =>
                onFiltersChange({ ...filters, searchQuery: e.target.value })
              }
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
          <select
            value={filters.type ?? ''}
            onChange={e =>
              onFiltersChange({
                ...filters,
                type: (e.target.value as any) || null,
                category: null, // Reset category when type changes
              })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Todos</option>
            <option value={TRANSACTION_TYPES.INCOME}>Receitas</option>
            <option value={TRANSACTION_TYPES.EXPENSE}>Despesas</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Categoria
          </label>
          <select
            value={filters.category ?? ''}
            onChange={e =>
              onFiltersChange({ ...filters, category: e.target.value || null })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Todas</option>
            {Object.values(categories).map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">De</label>
          <input
            type="date"
            value={filters.startDate ?? ''}
            onChange={e =>
              onFiltersChange({ ...filters, startDate: e.target.value || undefined })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Até</label>
          <input
            type="date"
            value={filters.endDate ?? ''}
            onChange={e =>
              onFiltersChange({ ...filters, endDate: e.target.value || undefined })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </div>
    </div>
  )
}
