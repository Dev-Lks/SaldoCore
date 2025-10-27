import axios from 'axios'
import type { Transaction } from '../types'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
})

export const fetchTransactions = async (): Promise<Transaction[]> => {
  const res = await API.get('/api/transactions')
  return res.data
}

export const fetchTransaction = async (id: number): Promise<Transaction> => {
  const res = await API.get(`/api/transactions/${id}`)
  return res.data
}

export const fetchSummary = async (): Promise<any> => {
  const res = await API.get('/api/transactions/summary')
  return res.data
}

export const createTransaction = async (tx: Transaction): Promise<Transaction> => {
  const res = await API.post('/api/transactions/create', tx)
  return res.data
}

export const updateTransaction = async (id: number, tx: Transaction): Promise<Transaction> => {
  const res = await API.put(`/api/transactions/${id}`, tx)
  return res.data
}

export const deleteTransaction = async (id: number): Promise<void> => {
  await API.delete(`/api/transactions/${id}`)
}
