import { useAuth } from '@/context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { User, ShoppingBag, LogOut, Shield, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const stats = [
    { label: 'Total Produk', value: '20', icon: ShoppingBag, color: 'bg-[#6366f1]/10 text-[#6366f1]' },
    { label: 'Status Akun', value: 'Aktif', icon: Shield, color: 'bg-green-100 text-green-600' },
    { label: 'Sesi Login', value: 'Aktif', icon: Clock, color: 'bg-orange-100 text-orange-600' },
  ]

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-[#0f172a] rounded-3xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366f1]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#6366f1] rounded-2xl flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Selamat datang kembali,</p>
                <h1 className="text-white text-2xl font-extrabold">{user?.username}</h1>
                <p className="text-[#6366f1] text-xs font-mono mt-0.5 truncate max-w-xs">
                  Token: {user?.token}
                </p>
              </div>
            </div>
            <Button variant="destructive" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-slate-500 text-sm">{label}</p>
              <p className="text-[#0f172a] text-2xl font-extrabold mt-1">{value}</p>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h2 className="font-bold text-[#0f172a] text-lg mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#6366f1]" />
            Informasi Akun
          </h2>
          <div className="space-y-3">
            {[
              { label: 'Username', value: user?.username },
              { label: 'Token Autentikasi', value: user?.token },
              { label: 'Status', value: 'Authenticated ✓' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                <span className="text-slate-500 text-sm">{label}</span>
                <span className="text-[#0f172a] font-mono text-sm font-medium truncate max-w-xs">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button onClick={() => navigate('/products')} className="gap-2">
              <ShoppingBag className="w-4 h-4" /> Lihat Produk
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}