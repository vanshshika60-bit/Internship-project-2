import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/visualizer', label: 'Visualizer', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' },
  { to: '/history', label: 'History', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  { to: '/profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#080c14] flex">
      {/* Sidebar */}
      <aside className={`${collapsed ? 'w-[52px]' : 'w-[200px]'} fixed inset-y-0 left-0 z-50 bg-[#0a0f1a] border-r border-[#1a2536] transition-all duration-200 flex flex-col`}>
        {/* Logo */}
        <div className="h-[42px] flex items-center px-3 border-b border-[#1a2536] gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <span className="text-[12px] font-bold text-white tracking-tight">MathVision</span>
              <span className="text-[12px] font-bold text-[#3b82f6]"> AI</span>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-2 px-1.5 space-y-0.5">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to}
              className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}>
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="p-2 border-t border-[#1a2536]">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-[#0f1724]">
            <img src={user?.avatar} alt="" className="w-6 h-6 rounded bg-[#1a2536]" />
            {!collapsed && (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-medium text-[#c8d1dc] truncate">{user?.name}</p>
                </div>
                <button onClick={handleLogout} className="p-1 text-[#475569] hover:text-[#ef4444] transition-colors" title="Logout">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Collapse toggle */}
        <button onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-[46px] w-6 h-6 rounded-full bg-[#1a2536] border border-[#2a3a4e] flex items-center justify-center text-[#64748b] hover:text-white transition-colors z-50">
          <svg className={`w-3 h-3 transition-transform ${collapsed ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </aside>

      {/* Main */}
      <main className={`flex-1 min-h-screen transition-all duration-200 ${collapsed ? 'ml-[52px]' : 'ml-[200px]'}`}>
        {/* Top Bar */}
        <header className="h-[42px] bg-[#0a0f1a]/80 backdrop-blur-md border-b border-[#1a2536] px-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-[#475569] font-mono">MathVision AI v1.0</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              <span className="text-[10px] font-medium text-[#22c55e]">SYSTEM ONLINE</span>
            </div>
            <span className="text-[10px] text-[#334155] font-mono">{new Date().toLocaleDateString()}</span>
          </div>
        </header>

        {/* Content */}
        <div className="p-4">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
