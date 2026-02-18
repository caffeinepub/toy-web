import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Search } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../cart/CartContext';

export default function Header() {
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: '/catalog', search: { q: searchQuery } });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/generated/toy-store-logo.dim_512x512.png"
              alt="Toy Box Shop"
              className="h-10 w-10 rounded-full"
            />
            <span className="text-xl font-bold text-primary">Toy Box Shop</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              to="/catalog"
              search={{ category: 'Plush' }}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Plush
            </Link>
            <Link
              to="/catalog"
              search={{ category: 'Blocks' }}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Blocks
            </Link>
            <Link
              to="/catalog"
              search={{ category: 'Educational' }}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Educational
            </Link>
            <Link
              to="/catalog"
              search={{ category: 'Outdoor' }}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Outdoor
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden sm:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search toys..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-[200px] rounded-full border border-input bg-background pl-9 pr-4 text-sm transition-all focus:w-[240px] focus:outline-none focus:ring-2 focus:ring-ring lg:w-[240px]"
                />
              </div>
            </form>

            <Link
              to="/cart"
              className="relative rounded-full p-2 transition-colors hover:bg-accent"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
