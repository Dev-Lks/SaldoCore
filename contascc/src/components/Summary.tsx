import { DollarSign, TrendingUp, TrendingDown, PieChart } from 'lucide-react'
import type { TransactionSummary } from '../types'

type Props = {
  summary: TransactionSummary
  isLoading?: boolean
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  subtext,
  className = '',
}: {
  icon: React.ComponentType<{ className: string }>
  label: string
  value: string
  subtext?: string
  className?: string
}) {
  return (
    <div className={`p-6 rounded-lg shadow-sm border border-gray-200 bg-white ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
        </div>
        <div className="p-3 rounded-lg bg-gray-100">
          <Icon className="w-6 h-6 text-gray-600" />
        </div>
      </div>
    </div>
  )
}

export default function Summary({ summary, isLoading = false }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard
          icon={TrendingUp}
          label="Receitas"
          value={`+ R$ ${summary.totalIncome.toFixed(2)}`}
          className="hover:shadow-md transition-shadow"
        />
        <SummaryCard
          icon={TrendingDown}
          label="Despesas"
          value={`- R$ ${summary.totalExpense.toFixed(2)}`}
          className="hover:shadow-md transition-shadow"
        />
        <SummaryCard
          icon={DollarSign}
          label="Saldo"
          value={`R$ ${summary.balance.toFixed(2)}`}
          className={`hover:shadow-md transition-shadow ${
            summary.balance >= 0
              ? 'border-green-200 bg-green-50'
              : 'border-red-200 bg-red-50'
          }`}
        />
      </div>

      {/* Category breakdown - optional enhancement */}
      {Object.keys(summary.byCategory).length > 0 && (
        <div className="p-6 rounded-lg shadow-sm border border-gray-200 bg-white">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Resumo por Categoria</h3>
          </div>
          <div className="space-y-3">
            {Object.entries(summary.byCategory)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 5)
              .map(([category, value]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{category}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{
                          width: `${Math.min(
                            (value / Math.max(...Object.values(summary.byCategory))) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-20 text-right">
                      R$ {value.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
