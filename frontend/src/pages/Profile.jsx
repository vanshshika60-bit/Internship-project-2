import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, updateStats } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [editing, setEditing] = useState(false)

  const handleSave = () => {
    if (name.trim()) {
      const updated = { ...user, name: name.trim() }
      localStorage.setItem('mathvision_user', JSON.stringify(updated))
      window.location.reload()
    }
    setEditing(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <p className="text-dark-400 text-sm">Manage your account settings</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-6 mb-8">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-20 h-20 rounded-2xl bg-dark-800 border-2 border-primary-500/30"
          />
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
            <p className="text-dark-400 text-sm">{user?.email}</p>
            <p className="text-xs text-dark-500 mt-1">
              Member since {new Date(user?.joinDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Name</label>
            {editing ? (
              <div className="flex gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field flex-1"
                />
                <button onClick={handleSave} className="btn-primary py-2 px-4 text-sm">Save</button>
                <button onClick={() => setEditing(false)} className="btn-secondary py-2 px-4 text-sm">Cancel</button>
              </div>
            ) : (
              <div className="flex items-center justify-between p-3 bg-dark-800/50 rounded-xl border border-dark-700/50">
                <span className="text-dark-200">{user?.name}</span>
                <button
                  onClick={() => setEditing(true)}
                  className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Edit
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Email</label>
            <div className="p-3 bg-dark-800/50 rounded-xl border border-dark-700/50 text-dark-200">
              {user?.email}
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Learning Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Visualizations Created', value: user?.stats?.visualizationsCreated || 0, color: 'text-primary-400', bg: 'bg-primary-600/10' },
            { label: 'Topics Explored', value: user?.stats?.topicsExplored || 0, color: 'text-accent-400', bg: 'bg-accent-600/10' },
            { label: 'Practice Questions', value: user?.stats?.practiceCompleted || 0, color: 'text-green-400', bg: 'bg-green-600/10' },
            { label: 'Accuracy Rate', value: `${user?.stats?.accuracy || 0}%`, color: 'text-yellow-400', bg: 'bg-yellow-600/10' },
          ].map((stat, i) => (
            <div key={i} className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/30">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-dark-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-dark-800/50 rounded-xl border border-dark-700/50">
            <div>
              <p className="text-sm text-dark-200">Auto-rotate 3D models</p>
              <p className="text-xs text-dark-500">Automatically rotate visualizations</p>
            </div>
            <div className="w-10 h-6 bg-primary-600 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-dark-800/50 rounded-xl border border-dark-700/50">
            <div>
              <p className="text-sm text-dark-200">Show grid lines</p>
              <p className="text-xs text-dark-500">Display coordinate grid</p>
            </div>
            <div className="w-10 h-6 bg-primary-600 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-dark-800/50 rounded-xl border border-dark-700/50">
            <div>
              <p className="text-sm text-dark-200">Show axis labels</p>
              <p className="text-xs text-dark-500">Display X, Y, Z labels on axes</p>
            </div>
            <div className="w-10 h-6 bg-primary-600 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
