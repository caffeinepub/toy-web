import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetToyById } from '../hooks/useQueries';
import { useCart } from '../cart/CartContext';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function ProductDetailsPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const toyId = BigInt(id);
  const { data: toy, isLoading } = useGetToyById(toyId);

  const handleAddToCart = () => {
    if (!toy) return;

    setIsAdding(true);
    addItem({
      id: toy.id,
      name: toy.name,
      price: toy.price,
      image: toy.image || '/assets/generated/toy-placeholder.dim_800x800.png',
    });

    setTimeout(() => {
      setIsAdding(false);
    }, 600);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="mb-8 h-8 w-32 rounded bg-muted" />
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="aspect-square rounded-2xl bg-muted" />
              <div className="space-y-4">
                <div className="h-10 w-3/4 rounded bg-muted" />
                <div className="h-6 w-1/4 rounded bg-muted" />
                <div className="h-24 w-full rounded bg-muted" />
                <div className="h-12 w-full rounded-full bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!toy) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="py-16 text-center">
            <p className="mb-4 text-lg text-muted-foreground">Toy not found</p>
            <button
              onClick={() => navigate({ to: '/catalog' })}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const imageUrl = toy.image || '/assets/generated/toy-placeholder.dim_800x800.png';
  const price = Number(toy.price);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate({ to: '/catalog' })}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </button>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <img
              src={imageUrl}
              alt={toy.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
                {toy.name}
              </h1>
              <p className="text-lg text-muted-foreground">{toy.category}</p>
            </div>

            <div className="text-3xl font-bold text-primary">
              ${price.toFixed(2)}
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-foreground">Description</h2>
              <p className="text-muted-foreground">{toy.description}</p>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg disabled:opacity-50"
            >
              <ShoppingCart className="h-5 w-5" />
              {isAdding ? 'Added!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
