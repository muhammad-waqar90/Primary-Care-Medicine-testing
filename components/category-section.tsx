import { CategoryCard } from '@/components/category-card';
import { Category } from '@/types/category';

interface CategorySectionProps {
  title: string;
  categories: Category[];
  columns?: 3 | 4;
}

export function CategorySection({
  title,
  categories,
  columns = 3,
}: CategorySectionProps) {
  const gridCols =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="py-8">
      <h2 className="text-2xl md:text-3xl font-serif font-semibold text-center text-foreground mb-8">
        {title}
      </h2>
      <div className={`grid ${gridCols} gap-6`}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            slug={category.slug}
            group={category.group}
          />
        ))}
      </div>
    </section>
  );
}
