import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { FavoriteProvider } from '@/context/FavoriteContext'
import Navbar from '@/components/Navbar'
import PrivateRoute from '@/components/PrivateRoute'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Favorites from '@/pages/Favorites'

export default function App() {
  return (
    <AuthProvider>
      <FavoriteProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route element={<PrivateRoute />}>
                  <Route path="/favorites" element={<Favorites />} />
                </Route>
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </FavoriteProvider>
    </AuthProvider>
  )
}