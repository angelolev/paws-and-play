import { ShoppingBag, User, Sun, Moon } from 'lucide-react'

interface NavbarProps {
  dark: boolean
  onToggleTheme: () => void
}

export default function Navbar({ dark, onToggleTheme }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-[16px] bg-surface-container-lowest/80 saturate-[180%] transition-colors duration-300">
      <div className="max-w-7xl mx-auto w-full px-8 py-5 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight text-on-surface">
          PAWS & PLAY
        </a>

        <div className="hidden md:flex items-center gap-10">
          <a href="#shop" className="text-on-surface-variant hover:text-primary transition-colors font-medium">
            Shop
          </a>
          <a href="#about" className="text-on-surface-variant hover:text-primary transition-colors font-medium">
            About
          </a>
          <a href="#contact" className="text-on-surface-variant hover:text-primary transition-colors font-medium">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-all duration-300"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors" aria-label="Account">
            <User size={22} />
          </button>
          <button className="relative text-on-surface-variant hover:text-primary transition-colors" aria-label="Cart">
            <ShoppingBag size={22} />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-on-primary text-[10px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>
        </div>
      </div>
    </nav>
  )
}
