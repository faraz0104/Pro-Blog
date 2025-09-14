import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Switch from '@mui/material/Switch';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from "react-router-dom";

export default function Header({ mode, setMode }) {
  const toggle = () => setMode(m => (m === 'light' ? 'dark' : 'light'));

  return (
   <AppBar 
 position="fixed"
  elevation={1}
  sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <img src="/logo.png" alt="logo" style={{ width:44, height:44, borderRadius:8 }} />
          <div>
            <Typography variant="h6">Pro Blog</Typography>
            <Typography variant="caption" color="text.secondary">Make money with great content</Typography>
          </div>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
          <Button href="#" color="inherit" component={Link} to="/home">Home</Button>
            <Button color="inherit" component={Link} to="/about">About</Button>
        <Button color="inherit" component={Link} to="/contact">Contact</Button>
        <Button color="inherit" component={Link} to="/privacy">Privacy</Button>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Switch checked={mode === 'dark'} onChange={toggle} inputProps={{ 'aria-label': 'theme toggle' }} />
          <Button variant="contained" color="secondary" href="#posts">Read Latest</Button>
          <IconButton sx={{ display: { md: 'none' } }}><MenuIcon /></IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
