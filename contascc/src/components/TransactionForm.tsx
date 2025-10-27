import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { Transaction, TxType } from '../types'
import { TRANSACTION_TYPES, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../types'
import { Loader2, AlertCircle } from 'lucide-react'

const transactionSchema = z.object({
  description: z.string().min(3, 'Descrição deve ter pelo menos 3 caracteres'),
  transactionValue: z.number().positive('Valor deve ser maior que zero'),
  type: z.enum(['INCOME', 'EXPENSE']),
  category: z.string().min(1, 'Categoria é obrigatória'),
  date: z.string().refine(date => new Date(date) <= new Date(), 'Data não pode ser no futuro'),
})

type TransactionFormData = z.infer<typeof transactionSchema>

interface Props {
  initial?: Transaction | null
  onSave: (tx: Transaction) => Promise<void>
  onCancel?: () => void
  isLoading?: boolean
}

export default function TransactionForm({ initial = null, onSave, onCancel, isLoading = false }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      description: initial?.description ?? '',
      transactionValue: initial?.transactionValue ?? 0,
      type: (initial?.type as TxType) ?? 'EXPENSE',
      category: initial?.category ?? '',
      date: initial?.date ?? new Date().toISOString().slice(0, 10),
    },
  })

  const selectedType = watch('type')
  const categories = selectedType === 'INCOME' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const onSubmit = async (data: TransactionFormData) => {
    const tx: Transaction = {
      id: initial?.id,
      ...data,
    }
    await onSave(tx)
    reset()
  }

  const isProcessing = isSubmitting || isLoading

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Descrição
        </label>
        <input
          {...register('description')}
          id="description"
          type="text"
          placeholder="ex: Compra de groceries"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.description && (
          <div className="mt-1 flex items-center gap-1 text-sm text-red-600">
            <AlertCircle className="w-4 h-4" />
            {errors.description.message}
          </div>
        )}
      </div>

      {/* Value and Type */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="transactionValue" className="block text-sm font-medium text-gray-700">
            Valor
          </label>
          <div className="mt-1 relative">
            <span className="absolute left-3 top-2.5 text-gray-500">R$</span>
            <input
              {...register('transactionValue', { valueAsNumber: true })}
              id="transactionValue"
              type="number"
              step="0.01"
              placeholder="0.00"
              className="block w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          {errors.transactionValue && (
            <div className="mt-1 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle className="w-4 h-4" />
              {errors.transactionValue.message}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700">
            Tipo
          </label>
          <select
            {...register('type')}
            id="type"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value={TRANSACTION_TYPES.INCOME}>Receita</option>
            <option value={TRANSACTION_TYPES.EXPENSE}>Despesa</option>
          </select>
          {errors.type && (
            <div className="mt-1 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle className="w-4 h-4" />
              {errors.type.message}
            </div>
          )}
        </div>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
          Categoria
        </label>
        <select
          {...register('category')}
          id="category"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">Selecione uma categoria</option>
          {Object.entries(categories).map(([, value]) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        {errors.category && (
          <div className="mt-1 flex items-center gap-1 text-sm text-red-600">
            <AlertCircle className="w-4 h-4" />
            {errors.category.message}
          </div>
        )}
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">
          Data
        </label>
        <input
          {...register('date')}
          id="date"
          type="date"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.date && (
          <div className="mt-1 flex items-center gap-1 text-sm text-red-600">
            <AlertCircle className="w-4 h-4" />
            {errors.date.message}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isProcessing}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
          {initial ? 'Atualizar' : 'Criar'}
        </button>
      </div>
    </form>
  )
}
