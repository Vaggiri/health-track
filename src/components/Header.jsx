import { AppBar, Toolbar, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

export default function Header() {
  return (
    <AppBar position="static" color="primary" elevation={3}>
      <Toolbar>
        <FavoriteIcon sx={{ fontSize: 32, mr: 1, color: '#ea4c6e' }} />
        <Typography variant="h5" component="div" fontWeight={700} letterSpacing={2}>
          Health Tracker
        </Typography>
      </Toolbar>
    </AppBar>
  );
}