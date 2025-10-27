import { useMemo } from 'react'
import type { Transaction } from '../types'

export interface FilterOptions {
  searchQuery: string
  type?: 'INCOME' | 'EXPENSE' | null
  category?: string | null
  startDate?: string
  endDate?: string
}

export function useFilteredTransactions(transactions: Transaction[], filters: FilterOptions) {
  return useMemo(() => {
    return transactions.filter(transaction => {
      // Search filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase()
        if (
          !transaction.description.toLowerCase().includes(query) &&
          !transaction.category?.toLowerCase().includes(query)
        ) {
          return false
        }
      }

      // Type filter
      if (filters.type && transaction.type !== filters.type) {
        return false
      }

      // Category filter
      if (filters.category && transaction.category !== filters.category) {
        return false
      }

      // Date range filter
      if (filters.startDate && transaction.date < filters.startDate) {
        return false
      }

      if (filters.endDate && transaction.date > filters.endDate) {
        return false
      }

      return true
    })
  }, [transactions, filters])
}
