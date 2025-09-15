import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Switch from '@mui/material/Switch';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { Link } from "react-router-dom";

export default function Header({ mode, setMode }) {
  const [open, setOpen] = useState(false);

  const toggle = () => setMode(m => (m === 'light' ? 'dark' : 'light'));
  const toggleDrawer = (state) => () => setOpen(state);

  const menuItems = [
    { text: "Home", to: "/home" },
    { text: "About", to: "/about" },
    { text: "Contact", to: "/contact" },
    { text: "Privacy", to: "/privacy" }
  ];

  return (
    <>
      <AppBar 
        position="fixed"
        elevation={1}
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          bgcolor: mode === 'dark' ? 'grey.900' : 'primary.main'
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          {/* Left: Logo */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <img src="/logo.png" alt="logo" style={{ width:44, height:44, borderRadius:8 }} />
            <div>
              <Typography variant="h6">Pro Blog</Typography>
              <Typography variant="caption" color="text.secondary">Make money with great content</Typography>
            </div>
          </Box>

          {/* Center: Menu (desktop only) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
            {menuItems.map((item) => (
              <Button key={item.text} color="inherit" component={Link} to={item.to}>
                {item.text}
              </Button>
            ))}
          </Box>

          {/* Right: Switch + Read Latest + Hamburger (mobile only) */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Switch checked={mode === 'dark'} onChange={toggle} inputProps={{ 'aria-label': 'theme toggle' }} />
            <Button variant="contained" color="secondary" href="#posts">Read Latest</Button>
            <IconButton sx={{ display: { md: 'none' } }} onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 220 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {menuItems.map((item) => (
              <ListItem button key={item.text} component={Link} to={item.to}>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
          <Divider />
        </Box>
      </Drawer>
    </>
  );
}
