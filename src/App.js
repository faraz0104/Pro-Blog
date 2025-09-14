import React, { useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { getTheme } from './theme';

import ProBlog from './components/ProBlog';
import PostPage from './components/PostPage'; // new component
import Header from './components/Header';

import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";

export default function App() {
  const [mode, setMode] = useState('light');
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Header mode={mode} setMode={setMode} />
        <Routes>
          {/* Home page with your blog list */}
          <Route path="/" element={<ProBlog mode={mode} setMode={setMode} />} />
          <Route path="/home" element={<ProBlog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/post/:id" element={<PostPage />} />
          {/* New Post page for full articles */}
          <Route path="/post/:id" element={<PostPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
