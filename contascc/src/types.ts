// Constants for types and categories
export const TRANSACTION_TYPES = {
  INCOME: 'INCOME',
  EXPENSE: 'EXPENSE',
} as const

export const EXPENSE_CATEGORIES = {
  FOOD: 'Alimentação',
  TRANSPORT: 'Transporte',
  ENTERTAINMENT: 'Lazer',
  UTILITIES: 'Utilidades',
  HEALTH: 'Saúde',
  EDUCATION: 'Educação',
  SHOPPING: 'Compras',
  OTHER: 'Outro',
} as const

export const INCOME_CATEGORIES = {
  SALARY: 'Salário',
  FREELANCE: 'Freelance',
  INVESTMENT: 'Investimento',
  GIFT: 'Presente',
  OTHER: 'Outro',
} as const

export const ALL_CATEGORIES = {
  ...EXPENSE_CATEGORIES,
  ...INCOME_CATEGORIES,
} as const

// Types
export type TxType = 'INCOME' | 'EXPENSE'
export type ExpenseCategoryType = typeof EXPENSE_CATEGORIES[keyof typeof EXPENSE_CATEGORIES]
export type IncomeCategoryType = typeof INCOME_CATEGORIES[keyof typeof INCOME_CATEGORIES]
export type CategoryType = ExpenseCategoryType | IncomeCategoryType

// Interfaces
export interface Transaction {
  id?: number
  description: string
  transactionValue: number
  type: TxType
  category?: string
  date: string // ISO date yyyy-mm-dd
}

export interface TransactionSummary {
  totalIncome: number
  totalExpense: number
  balance: number
  byCategory: Record<string, number>
}

export interface ApiError {
  status: number
  message: string
  details?: Record<string, string>
}
