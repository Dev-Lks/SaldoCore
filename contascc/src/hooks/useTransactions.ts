import { useState, useCallback, useEffect } from 'react'
import type { Transaction } from '../types'
import {
  fetchTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from '../api/transactions'

interface UseTransactionsState {
  data: Transaction[]
  loading: boolean
  error: string | null
}

export function useTransactions() {
  const [state, setState] = useState<UseTransactionsState>({
    data: [],
    loading: true,
    error: null,
  })

  const load = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    try {
      const data = await fetchTransactions()
      setState({ data, loading: false, error: null })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar transações'
      setState(prev => ({ ...prev, loading: false, error: message }))
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const create = useCallback(
    async (transaction: Transaction) => {
      try {
        const created = await createTransaction(transaction)
        setState(prev => ({
          ...prev,
          data: [created, ...prev.data],
        }))
        return created
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao criar transação'
        setState(prev => ({ ...prev, error: message }))
        throw err
      }
    },
    []
  )

  const update = useCallback(async (transaction: Transaction) => {
    if (!transaction.id) throw new Error('ID is required for update')
    try {
      const updated = await updateTransaction(transaction.id, transaction)
      setState(prev => ({
        ...prev,
        data: prev.data.map(t => (t.id === updated.id ? updated : t)),
      }))
      return updated
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar transação'
      setState(prev => ({ ...prev, error: message }))
      throw err
    }
  }, [])

  const remove = useCallback(async (id: number) => {
    try {
      await deleteTransaction(id)
      setState(prev => ({
        ...prev,
        data: prev.data.filter(t => t.id !== id),
      }))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao deletar transação'
      setState(prev => ({ ...prev, error: message }))
      throw err
    }
  }, [])

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }))
  }, [])

  return {
    transactions: state.data,
    loading: state.loading,
    error: state.error,
    load,
    create,
    update,
    remove,
    clearError,
  }
}
