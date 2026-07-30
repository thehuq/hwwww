import { AppBar, Toolbar, Typography, IconButton, Badge, Button, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { user, logout } = useAuth();
  const { carts } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky" elevation={0} color="transparent" sx={{ bgcolor: '#161B22', color: '#fff' }}>
      <Toolbar sx={{ gap: 2 }}>
        <Box
          component={Link}
          to="/"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'inherit', flexGrow: 1 }}
        >
          <StorefrontIcon sx={{ color: '#3DDC97' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.3 }}>
            Mini Shop
          </Typography>
        </Box>

        {user && (
          <>
            <Typography variant="body2" sx={{ opacity: 0.75, display: { xs: 'none', sm: 'block' } }}>
              {user.email}
            </Typography>
            <IconButton component={Link} to="/cart" sx={{ color: '#fff' }}>
              <Badge badgeContent={carts.length} color="success">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
            <Button onClick={handleLogout} sx={{ color: '#fff', textTransform: 'none' }}>
              Đăng xuất
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
