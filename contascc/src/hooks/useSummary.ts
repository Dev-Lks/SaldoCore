import { useMemo } from 'react'
import type { Transaction, TransactionSummary } from '../types'

export function useSummary(transactions: Transaction[]): TransactionSummary {
  return useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'INCOME')
      .reduce((sum, t) => sum + Number(t.transactionValue), 0)

    const expense = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + Number(t.transactionValue), 0)

    const byCategory: Record<string, number> = {}
    transactions.forEach(t => {
      if (t.category) {
        byCategory[t.category] = (byCategory[t.category] || 0) + Number(t.transactionValue)
      }
    })

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      byCategory,
    }
  }, [transactions])
}
