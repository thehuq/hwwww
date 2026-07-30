import { useEffect, useState } from 'react';
import { Box, Container, Grid, Typography, CircularProgress, Alert, Chip, Stack } from '@mui/material';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['all', "men's clothing", "women's clothing", 'jewelery', 'electronics'];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    const url =
      category === 'all'
        ? 'https://fakestoreapi.com/products'
        : `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải danh sách sản phẩm.');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category]);

  return (
    <Box sx={{ bgcolor: '#F4F1EA', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
          Sản phẩm nổi bật
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          Dữ liệu được lấy trực tiếp từ FakeStoreAPI
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              label={c}
              onClick={() => setCategory(c)}
              sx={{
                textTransform: 'capitalize',
                bgcolor: category === c ? '#161B22' : '#fff',
                color: category === c ? '#fff' : '#161B22',
                border: '1px solid #E7E2D8',
                fontWeight: 600,
                '&:hover': { bgcolor: category === c ? '#2A313C' : '#EFEAE0' },
              }}
            />
          ))}
        </Stack>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress sx={{ color: '#161B22' }} />
          </Box>
        )}

        {!loading && error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && (
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
