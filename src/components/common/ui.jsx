import React from 'react'

export const Card = ({ className = '', children }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${className}`}>{children}</div>
)

export const SectionTitle = ({ title, subtitle, action }) => (
  <div className="flex items-start justify-between gap-4 mb-5">
    <div>
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
    </div>
    {action}
  </div>
)

const badgeColors = {
  gray: 'bg-gray-100 text-gray-700',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
  yellow: 'bg-yellow-100 text-yellow-800',
  red: 'bg-red-100 text-red-700',
  purple: 'bg-purple-100 text-purple-700',
  teal: 'bg-primary-100 text-primary-700',
}

export const Badge = ({ color = 'gray', children }) => (
  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badgeColors[color]}`}>{children}</span>
)

export const ProgressBar = ({ value, color = 'bg-primary-500', height = 'h-2' }) => (
  <div className={`w-full bg-gray-200 rounded-full ${height}`}>
    <div className={`${color} ${height} rounded-full transition-all duration-500`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
  </div>
)

export const StatCard = ({ title, value, note, icon: Icon, tone = 'text-primary-600 bg-primary-50' }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
      </div>
      {Icon && (
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${tone}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  </div>
)

export const FilterChips = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((opt) => (
      <button
        key={opt}
        onClick={() => onChange(opt)}
        className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
          value === opt
            ? 'bg-primary-600 text-white border-primary-600'
            : 'bg-white text-gray-600 border-gray-300 hover:border-primary-300 hover:bg-primary-50'
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
)

export const Button = ({ variant = 'primary', className = '', children, ...props }) => {
  const styles = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    outline: 'bg-white text-primary-700 border border-primary-600 hover:bg-primary-50',
    ghost: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    done: 'bg-green-100 text-green-700 cursor-default',
  }
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export const matchColor = (value) => (value >= 85 ? 'green' : value >= 70 ? 'teal' : value >= 60 ? 'yellow' : 'gray')

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
