import React, { useState } from 'react'
import { LogOut, Menu, X, GraduationCap, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { BRAND, SIH } from '../../config/brand'

// Shared sidebar + header layout used by the Academician, Industry and Institution dashboards.
const DashboardShell = ({ roleLabel, items, active, onChange, headerName, headerSub, children }) => {
  const [open, setOpen] = useState(false)
  const { logout, user } = useAuth()
  const current = items.find((i) => i.id === active)

  return (
    <div className="flex h-screen bg-gray-50">
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-lg"
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed lg:relative left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-xl z-40 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <Link to="/" className="p-4 border-b border-gray-200 flex items-center space-x-3">
          <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white" size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-900">{BRAND.name}</h1>
            <p className="text-xs text-gray-500">{roleLabel} Portal</p>
          </div>
        </Link>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onChange(item.id)
                  setOpen(false)
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                }`}
              >
                <Icon size={19} className="flex-shrink-0" />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            )
          })}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-400 mb-3">
            {SIH.edition} · {SIH.psId}
          </p>
          <button
            onClick={logout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={19} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between">
          <div className="pl-10 lg:pl-0">
            <h1 className="text-2xl font-bold text-gray-900">{current?.label}</h1>
            <p className="text-sm text-gray-500 mt-1">{headerSub}</p>
          </div>
          <div className="flex items-center space-x-4">
            <Bell size={20} className="text-gray-500" />
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold">
                {(headerName || user?.email || 'U').charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-900">{headerName}</p>
                <p className="text-xs text-gray-500">{roleLabel}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default DashboardShell
