import { Card, CardMedia, CardContent, Typography, Button, Box, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        border: '1px solid #E7E2D8',
        boxShadow: 'none',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(22,27,34,0.08)',
        },
      }}
    >
      <Box sx={{ p: 2, bgcolor: '#fff', display: 'flex', justifyContent: 'center' }}>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{ height: 180, width: 'auto', objectFit: 'contain' }}
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Chip
          label={product.category}
          size="small"
          sx={{ alignSelf: 'flex-start', bgcolor: '#EAF7F0', color: '#1E7A52', fontWeight: 600 }}
        />
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: 48,
          }}
        >
          {product.title}
        </Typography>
        <Typography variant="h6" sx={{ color: '#161B22', fontWeight: 700 }}>
          ${product.price}
        </Typography>
        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate(`/products/${product.id}`)}
          sx={{
            mt: 'auto',
            textTransform: 'none',
            bgcolor: '#161B22',
            fontWeight: 600,
            '&:hover': { bgcolor: '#2A313C' },
          }}
        >
          Xem chi tiết
        </Button>
      </CardContent>
    </Card>
  );
}
