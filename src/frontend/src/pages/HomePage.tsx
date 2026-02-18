import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Plush', icon: '🧸' },
  { name: 'Blocks', icon: '🧱' },
  { name: 'Educational', icon: '📚' },
  { name: 'Outdoor', icon: '⚽' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
                Welcome to <span className="text-primary">Toy Box Shop</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Discover magical toys that spark imagination and bring endless joy to
                children of all ages. Quality toys, happy memories.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/catalog"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
                >
                  Shop Now <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/toy-store-hero.dim_1600x600.png"
                alt="Toy Box Shop Hero"
                className="w-full rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Shop by Category
            </h2>
            <p className="text-lg text-muted-foreground">
              Find the perfect toy for every interest
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/catalog"
                search={{ category: category.name }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 text-6xl">{category.icon}</div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary">
                  {category.name}
                </h3>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Browse <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 text-4xl">🎁</div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                Quality Toys
              </h3>
              <p className="text-muted-foreground">
                Carefully selected toys that meet the highest safety standards
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">🚚</div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                Fast Delivery
              </h3>
              <p className="text-muted-foreground">
                Quick and reliable shipping to bring joy to your doorstep
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">💝</div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                Gift Wrapping
              </h3>
              <p className="text-muted-foreground">
                Beautiful gift wrapping available for all occasions
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
