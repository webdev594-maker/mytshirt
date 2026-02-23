import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../redux/store';
import { fetchProducts } from '../redux/slices/productsSlice';
import Layout from '../components/Layout';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';

const Index = () => {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  return (
    <Layout>
      <HeroSection />
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Featured Products
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Handpicked essentials for every style and need.
          </p>
        </div>

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive font-medium">Failed to load products. Please try again later.</p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {status === 'loading' &&
            Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
          {status === 'succeeded' &&
            items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
