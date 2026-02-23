import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../redux/store';
import { fetchProducts } from '../redux/slices/productsSlice';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';

const categories = [
  { label: 'All', value: '' },
  { label: "Men's Clothing", value: "men's clothing" },
  { label: "Women's Clothing", value: "women's clothing" },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Jewelry', value: 'jewelery' },
];

const categoryMap = {
  men: "men's clothing",
  women: "women's clothing",
  electronics: 'electronics',
  jewelery: 'jewelery',
};

const ProductsPage = () => {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.products);
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get('category') || '';
  const sortOrder = searchParams.get('sort') || '';

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  const resolvedCategory = categoryMap[activeCategory] || activeCategory;

  const filtered = useMemo(() => {
    let result = [...items];
    if (resolvedCategory) {
      result = result.filter((p) => p.category === resolvedCategory);
    }
    if (sortOrder === 'low') result.sort((a, b) => a.price - b.price);
    if (sortOrder === 'high') result.sort((a, b) => b.price - a.price);
    return result;
  }, [items, resolvedCategory, sortOrder]);

  const setCategory = (val) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set('category', val);
    else params.delete('category');
    setSearchParams(params);
  };

  const setSort = (val) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set('sort', val);
    else params.delete('sort');
    setSearchParams(params);
  };

  return (
    <Layout>
      <section className="container mx-auto px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-foreground mb-8">All Products</h1>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          {categories.map((cat) => {
            const isActive =
              (cat.value === '' && !resolvedCategory) || cat.value === resolvedCategory;
            return (
              <button
                key={cat.value}
                onClick={() =>
                  setCategory(
                    cat.value === '' ? '' : Object.keys(categoryMap).find((k) => categoryMap[k] === cat.value) || cat.value
                  )
                }
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? 'hero-gradient text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}

          <select
            value={sortOrder}
            onChange={(e) => setSort(e.target.value)}
            className="ml-auto bg-card border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground"
          >
            <option value="">Sort by</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {status === 'loading' &&
            Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
          {status === 'succeeded' &&
            filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          {status === 'succeeded' && filtered.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground py-12">No products found.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProductsPage;
