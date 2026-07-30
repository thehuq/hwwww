import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Rating,
  Chip,
  CircularProgress,
  Alert,
  Snackbar,
  IconButton,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [snackOpen, setSnackOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Không tìm thấy sản phẩm.');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setProduct(data);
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
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product.id);
    setSnackOpen(true);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress sx={{ color: '#161B22' }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: '#F4F1EA', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ textTransform: 'none', mb: 2, color: '#161B22' }}
        >
          Quay lại
        </Button>

        <Grid container spacing={4} sx={{ bgcolor: '#fff', borderRadius: 4, p: { xs: 2, sm: 4 }, border: '1px solid #E7E2D8' }}>
          <Grid size={{ xs: 12, sm: 5 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                minHeight: 280,
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.title}
                sx={{ maxHeight: 320, maxWidth: '100%', objectFit: 'contain' }}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 7 }}>
            <Chip
              label={product.category}
              size="small"
              sx={{ mb: 1.5, textTransform: 'capitalize', bgcolor: '#EAF7F0', color: '#1E7A52', fontWeight: 600 }}
            />
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {product.title}
            </Typography>

            {product.rating && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Rating value={product.rating.rate} precision={0.1} readOnly size="small" />
                <Typography variant="body2" color="text.secondary">
                  ({product.rating.count} đánh giá)
                </Typography>
              </Box>
            )}

            <Typography variant="h4" sx={{ fontWeight: 700, color: '#161B22', mb: 2 }}>
              ${product.price}
            </Typography>

            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7 }}>
              {product.description}
            </Typography>

            <Button
              variant="contained"
              size="large"
              startIcon={<AddShoppingCartIcon />}
              onClick={handleAddToCart}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                bgcolor: '#161B22',
                '&:hover': { bgcolor: '#2A313C' },
              }}
            >
              Thêm vào giỏ hàng
            </Button>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackOpen}
        autoHideDuration={2000}
        onClose={() => setSnackOpen(false)}
        message="Đã thêm vào giỏ hàng"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
}
