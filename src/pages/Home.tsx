import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  { icon: Truck, title: 'Free Shipping', desc: 'Gratis ongkir untuk pembelian di atas Rp 300.000' },
  { icon: ShieldCheck, title: 'Garansi Resmi', desc: 'Semua produk bergaransi resmi 1 tahun' },
  { icon: Star, title: 'Produk Pilihan', desc: 'Kurasi produk terbaik dari berbagai kategori' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-[#1a1a2e] text-white py-28 px-4 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#e94560]/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#e94560]/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <p className="text-[#e94560] font-mono text-xs uppercase tracking-widest mb-4">
            — Selamat Datang di —
          </p>
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 leading-none tracking-tight">
            NEXO<span className="text-[#e94560]">SHOP</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-lg mx-auto mb-10">
            Temukan produk terbaik dengan harga terjangkau. Belanja mudah, cepat, dan terpercaya.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/products">
              <Button size="lg" className="gap-2 shadow-lg shadow-[#e94560]/30">
                Lihat Produk <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/cart">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white hover:text-[#1a1a2e]"
              >
                Keranjang Saya
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
            >
              <div className="bg-[#e94560]/10 p-3 rounded-xl shrink-0">
                <Icon className="text-[#e94560] w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-[#1a1a2e] mb-1">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-[#e94560] rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-extrabold mb-3">Siap untuk Belanja?</h2>
          <p className="text-white/80 mb-7 text-sm">
            Jelajahi ratusan produk pilihan kami sekarang juga.
          </p>
          <Link to="/products">
            <Button size="lg" className="bg-white text-[#e94560] hover:bg-gray-100 gap-2">
              Mulai Belanja <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}