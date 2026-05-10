export default function About() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-violet-400 uppercase tracking-widest mb-2">Who We Are</p>
        <h1 className="text-4xl font-bold text-gray-900">About</h1>
        <div className="w-12 h-1 bg-violet-500 rounded-full mt-3"></div>
      </div>

      <div className="bg-white border border-violet-100 rounded-2xl p-8 shadow-sm">
        <p className="text-gray-600 leading-relaxed text-lg">
          Ini adalah halaman About dari project Multi Page Blog. Blog ini dibuat menggunakan React, React Router, Tailwind CSS, dan ShadCN UI.
        </p>
      </div>
    </div>
  );
}