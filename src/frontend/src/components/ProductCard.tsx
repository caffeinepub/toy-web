import { Link } from '@tanstack/react-router';
import type { Toy } from '../backend';

interface ProductCardProps {
  toy: Toy;
}

export default function ProductCard({ toy }: ProductCardProps) {
  const imageUrl = toy.image || '/assets/generated/toy-placeholder.dim_800x800.png';
  const price = Number(toy.price);

  return (
    <Link
      to="/product/$id"
      params={{ id: toy.id.toString() }}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={toy.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary">
          {toy.name}
        </h3>
        <p className="text-sm text-muted-foreground">{toy.category}</p>
        <p className="mt-2 text-lg font-bold text-primary">${price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
