import { useState } from 'react'
import { useTransactions, useSummary, useFilteredTransactions, type FilterOptions } from './hooks'
import { useToast } from './components/Toast'
import TransactionList from './components/TransactionList'
import TransactionForm from './components/TransactionForm'
import Summary from './components/Summary'
import FilterBar from './components/FilterBar'
import type { Transaction } from './types'
import { Plus } from 'lucide-react'

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    type: null,
    category: null,
    startDate: undefined,
    endDate: undefined,
  })

  const { transactions, loading, error, create, update, remove, clearError } = useTransactions()
  const summary = useSummary(transactions)
  const filteredTransactions = useFilteredTransactions(transactions, filters)
  const { addToast } = useToast()

  // Handle errors
  if (error && !isFormOpen) {
    setTimeout(() => clearError(), 3000)
  }

  const handleSave = async (tx: Transaction) => {
    try {
      if (tx.id) {
        await update(tx)
        addToast('Transação atualizada com sucesso', 'success')
      } else {
        await create(tx)
        addToast('Transação criada com sucesso', 'success')
      }
      setIsFormOpen(false)
      setEditingTransaction(null)
    } catch {
      addToast('Erro ao salvar transação', 'error')
    }
  }

  const handleEdit = (tx: Transaction) => {
    setEditingTransaction(tx)
    setIsFormOpen(true)
  }

  const handleDelete = async (id?: number) => {
    if (!id) return

    if (!window.confirm('Tem certeza que deseja excluir esta transação?')) return

    try {
      await remove(id)
      addToast('Transação excluída com sucesso', 'success')
    } catch {
      addToast('Erro ao excluir transação', 'error')
    }
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingTransaction(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              💰 Contas.cc
            </h1>
            <p className="text-sm text-gray-600 mt-1">Seu gerenciador de finanças pessoais</p>
          </div>
          <button
            onClick={() => {
              setEditingTransaction(null)
              setIsFormOpen(true)
            }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Nova Transação
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Error Banner */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
              <button
                onClick={clearError}
                className="text-red-600 hover:text-red-800"
              >
                ✕
              </button>
            </div>
          )}

          {/* Summary Cards */}
          <Summary summary={summary} isLoading={loading} />

          {/* Filter Bar */}
          <FilterBar filters={filters} onFiltersChange={setFilters} />

          {/* Transactions Section */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Transações ({filteredTransactions.length})
                </h2>
              </div>
            </div>
            <TransactionList
              transactions={filteredTransactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isLoading={loading}
            />
          </div>
        </div>
      </main>

      {/* Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingTransaction ? 'Editar Transação' : 'Nova Transação'}
              </h3>
              <button
                onClick={handleCloseForm}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="px-6 py-4">
              <TransactionForm
                initial={editingTransaction}
                onSave={handleSave}
                onCancel={handleCloseForm}
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-sm text-gray-600">
            Contas.cc © {new Date().getFullYear()} | Desenvolvido com React + TypeScript
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

