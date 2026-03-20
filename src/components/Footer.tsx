export default function Footer() {
  return (
    <footer className="bg-surface-container-high px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#" className="text-lg font-bold tracking-tight text-on-surface">
          PAWS & PLAY
        </a>

        <div className="flex items-center gap-8 text-sm text-on-surface-variant">
          <a href="#" className="hover:text-primary transition-colors">Shop</a>
          <a href="#" className="hover:text-primary transition-colors">About</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        </div>

        <p className="text-sm text-outline">
          &copy; 2026 Paws & Play. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
