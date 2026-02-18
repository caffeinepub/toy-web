import { useSearch } from '@tanstack/react-router';
import { useState, useMemo } from 'react';
import { useGetAllToys, useGetToysByCategory } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';

export default function CatalogPage() {
  const search = useSearch({ strict: false }) as { category?: string; q?: string };
  const [searchQuery, setSearchQuery] = useState(search.q || '');

  const { data: allToys, isLoading: loadingAll } = useGetAllToys();
  const { data: categoryToys, isLoading: loadingCategory } = useGetToysByCategory(
    search.category || ''
  );

  const isLoading = search.category ? loadingCategory : loadingAll;
  const toys = search.category ? categoryToys : allToys;

  const filteredToys = useMemo(() => {
    if (!toys) return [];
    if (!searchQuery.trim()) return toys;

    const query = searchQuery.toLowerCase();
    return toys.filter((toy) => toy.name.toLowerCase().includes(query));
  }, [toys, searchQuery]);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            {search.category ? `${search.category} Toys` : 'All Toys'}
          </h1>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-full border border-input bg-background pl-11 pr-4 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl bg-muted"
              />
            ))}
          </div>
        ) : filteredToys && filteredToys.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredToys.map((toy) => (
              <ProductCard key={toy.id.toString()} toy={toy} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg text-muted-foreground">
              {searchQuery
                ? `No toys found matching "${searchQuery}"`
                : 'No toys available'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
