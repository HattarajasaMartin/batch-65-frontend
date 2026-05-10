import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Film, Loader2, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) { setError('Password minimal 6 karakter'); return }
    setLoading(true)
    setTimeout(() => {
      const ok = register(name, email, password)
      if (ok) { navigate('/') }
      else { setError('Email sudah terdaftar'); setLoading(false) }
    }, 500)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 text-2xl font-bold text-primary">
            <Film className="h-7 w-7" />MovieList
          </div>
        </div>
        <Card className="border-border/50">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl">Buat akun baru</CardTitle>
            <CardDescription>Daftar untuk menyimpan film favoritmu</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              {error && (
                <div className="bg-destructive/10 border border-destructive/30 text-destructive text-sm px-3 py-2 rounded-md">{error}</div>
              )}
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="name">Nama</label>
                <Input id="name" placeholder="Nama lengkap kamu" value={name}
                  onChange={e => setName(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="email">Email</label>
                <Input id="email" type="email" placeholder="kamu@email.com" value={email}
                  onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="password">
                  Password <span className="text-muted-foreground font-normal">(min. 6 karakter)</span>
                </label>
                <div className="relative">
                  <Input id="password" type={showPass ? 'text' : 'password'} placeholder="••••••••"
                    value={password} onChange={e => setPassword(e.target.value)} required className="pr-10" />
                  <button type="button" onClick={() => setShowPass(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Daftar
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-primary hover:underline font-medium">Login di sini</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}