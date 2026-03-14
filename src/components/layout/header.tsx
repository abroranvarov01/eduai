import Link from 'next/link'

export function Header() {
  return (
    <header className="w-full border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <span className="text-base font-light text-foreground tracking-tight">EduAI</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link 
            href="/account"
            className="text-xs text-muted-foreground font-light uppercase tracking-widest"
          >
            Account
          </Link>
        </nav>
      </div>
    </header>
  )
}
