export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="w-24 h-24 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mb-8">
        <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>
      <h3 className="font-display text-2xl font-bold text-[var(--color-ink)] mb-2">Terjadi Kesalahan</h3>
      <p className="font-body text-[var(--color-muted)] text-sm max-w-sm leading-relaxed mb-8">{message}</p>
      <button onClick={onRetry} className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-ink)] text-white rounded-xl font-body font-medium text-sm hover:bg-[var(--color-accent)] transition-colors duration-200 cursor-pointer">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Coba Lagi
      </button>
    </div>
  )
}