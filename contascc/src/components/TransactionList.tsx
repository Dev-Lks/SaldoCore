import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Trash2, Edit2, TrendingUp, TrendingDown } from 'lucide-react'
import type { Transaction } from '../types.ts'

type Props = {
  transactions: Transaction[]
  onEdit: (tx: Transaction) => void
  onDelete: (id?: number) => void
  isLoading?: boolean
}

export default function TransactionList({ transactions, onEdit, onDelete, isLoading = false }: Props) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="text-gray-500">Carregando transações...</div>
      </div>
    )
  }

  if (transactions.length === 0) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-center">
          <div className="text-gray-400 text-lg">Nenhuma transação encontrada</div>
          <p className="text-gray-500 text-sm mt-1">Comece adicionando uma nova transação</p>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Descrição</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Categoria</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Data</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Valor</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Ações</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, idx) => (
            <tr key={tx.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="px-6 py-4 text-sm text-gray-900">{tx.description}</td>
              <td className="px-6 py-4 text-sm">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                  {tx.category}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {format(new Date(tx.date), 'dd MMM yyyy', { locale: ptBR })}
              </td>
              <td className="px-6 py-4 text-right text-sm font-semibold">
                <div
                  className={`flex items-center justify-end gap-2 ${
                    tx.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {tx.type === 'INCOME' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {tx.type === 'INCOME' ? '+' : '-'} {Math.abs(tx.transactionValue).toFixed(2)}
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => onEdit(tx)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Editar"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(tx.id)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
