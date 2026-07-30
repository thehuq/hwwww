import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  IconButton,
  Divider,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { carts, addToCart, removeOneFromCart, removeAllFromCart, clearCart } = useCart();
  const [productsById, setProductsById] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const uniqueIds = [...new Set(carts)];

  useEffect(() => {
    if (uniqueIds.length === 0) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError('');

    Promise.all(
      uniqueIds
        .filter((id) => !productsById[id])
        .map((id) =>
          fetch(`https://fakestoreapi.com/products/${id}`).then((res) => {
            if (!res.ok) throw new Error('Không thể tải thông tin sản phẩm.');
            return res.json();
          })
        )
    )
      .then((newProducts) => {
        if (cancelled) return;
        setProductsById((prev) => {
          const next = { ...prev };
          newProducts.forEach((p) => {
            next[p.id] = p;
          });
          return next;
        });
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
  }, [carts.join(',')]);

  const items = uniqueIds
    .map((id) => {
      const product = productsById[id];
      const quantity = carts.filter((c) => c === id).length;
      return product ? { product, quantity } : null;
    })
    .filter(Boolean);

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress sx={{ color: '#161B22' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#F4F1EA', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          Giỏ hàng của bạn
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {items.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: 'center',
              borderRadius: 4,
              border: '1px solid #E7E2D8',
            }}
          >
            <ShoppingBagOutlinedIcon sx={{ fontSize: 56, color: '#B9B2A2', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Giỏ hàng đang trống
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Hãy khám phá cửa hàng và thêm sản phẩm yêu thích của bạn.
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/')}
              sx={{ textTransform: 'none', bgcolor: '#161B22', '&:hover': { bgcolor: '#2A313C' } }}
            >
              Tiếp tục mua sắm
            </Button>
          </Paper>
        ) : (
          <>
            <Paper elevation={0} sx={{ borderRadius: 4, border: '1px solid #E7E2D8', overflow: 'hidden' }}>
              {items.map(({ product, quantity }, idx) => (
                <Box key={product.id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2.5 }}>
                    <Box
                      component="img"
                      src={product.image}
                      alt={product.title}
                      sx={{ width: 64, height: 64, objectFit: 'contain' }}
                    />
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 600,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {product.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        ${product.price} / sản phẩm
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <IconButton size="small" onClick={() => removeOneFromCart(product.id)}>
                        <RemoveIcon fontSize="small" />
                      </IconButton>
                      <Typography sx={{ minWidth: 24, textAlign: 'center', fontWeight: 600 }}>
                        {quantity}
                      </Typography>
                      <IconButton size="small" onClick={() => addToCart(product.id)}>
                        <AddIcon fontSize="small" />
                      </IconButton>
                    </Box>

                    <Typography sx={{ minWidth: 70, textAlign: 'right', fontWeight: 700 }}>
                      ${(product.price * quantity).toFixed(2)}
                    </Typography>

                    <IconButton onClick={() => removeAllFromCart(product.id)} sx={{ color: '#B9564C' }}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Box>
                  {idx < items.length - 1 && <Divider />}
                </Box>
              ))}
            </Paper>

            <Paper
              elevation={0}
              sx={{ mt: 3, p: 3, borderRadius: 4, border: '1px solid #E7E2D8', display: 'flex', flexDirection: 'column', gap: 2 }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Tổng cộng
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  ${total.toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  onClick={clearCart}
                  sx={{ textTransform: 'none', borderColor: '#161B22', color: '#161B22' }}
                >
                  Xóa giỏ hàng
                </Button>
                <Button
                  variant="contained"
                  sx={{ textTransform: 'none', bgcolor: '#161B22', ml: 'auto', '&:hover': { bgcolor: '#2A313C' } }}
                >
                  Thanh toán
                </Button>
              </Box>
            </Paper>
          </>
        )}
      </Container>
    </Box>
  );
}
