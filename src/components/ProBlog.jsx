import React, { useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Header from './Header';
import PostCard from './PostCard';
import { Helmet } from 'react-helmet';
import postsData from "../data/posts.json";

export default function ProBlog({ mode, setMode }) {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState(postsData);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setFiltered(postsData);
    } else {
      setFiltered(
        postsData.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q)
        )
      );
    }
  }, [query]);

  return (
    <>
      <Helmet>
        <title>Pro Blog — Earn with your content</title>
        <meta
          name="description"
          content="A professional blog template ready for monetization (ads, affiliates, products)."
        />
        {/* Load AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX"
          crossOrigin="anonymous"
        ></script>
      </Helmet>

      <Header mode={mode} setMode={setMode} />

      <Container sx={{ mt: 12 }} maxWidth="lg">
        {/* Hero Section */}
        <Paper
          sx={{
            p: 4,
            mb: 4,
            background: 'linear-gradient(90deg,#0f172a 0%, #0b1220 100%)',
            color: 'white',
          }}
          elevation={2}
        >
          <Typography variant="h3" fontWeight={700}>
            Turn your skills into income
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, mb: 2 }}>
            Build small projects, write helpful posts, and monetize your audience.
          </Typography>
          <a href="#posts" style={{ textDecoration: 'none' }}>
            <Box
              component="span"
              sx={{
                px: 2,
                py: 1,
                background: 'white',
                color: '#0b1220',
                borderRadius: 1,
                fontWeight: 700,
              }}
            >
              Read Latest Posts
            </Box>
          </a>
        </Paper>

        <Grid container spacing={3}>
          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'sticky', top: 88 }}>
              {/* Search */}
              <Paper sx={{ p: 2, mb: 2 }}>
                <TextField
                  fullWidth
                  placeholder="Search posts..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  variant="outlined"
                />
              </Paper>

              {/* Latest Posts */}
              <Paper sx={{ p: 2, mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Latest Posts
                </Typography>
                <Box component="ul" sx={{ pl: 2, mt: 1 }}>
                  {postsData.slice(0, 5).map((p) => (
                    <li key={p.id}>
                      <a href={`#post-${p.id}`}>{p.title}</a>
                    </li>
                  ))}
                </Box>
              </Paper>

              {/* Newsletter */}
              <Paper sx={{ p: 2, mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Subscribe & Grow
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Get tips and updates straight to your inbox.
                </Typography>
                <TextField fullWidth size="small" placeholder="Enter your email" sx={{ mb: 1 }} />
                <Button fullWidth variant="contained">Subscribe</Button>
              </Paper>

              {/* Sidebar Ad */}
              <Paper
                sx={{
                  p: 1,
                  mb: 2,
                  minHeight: 250,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ins
                  className="adsbygoogle"
                  style={{ display: 'block' }}
                  data-ad-client="ca-pub-XXXXXXXX"
                  data-ad-slot="1234567890"
                  data-ad-format="auto"
                  data-full-width-responsive="true"
                ></ins>
              </Paper>
            </Box>
          </Grid>

          {/* Posts */}
          <Grid item xs={12} md={8}>
            <Grid container spacing={2} id="posts">
              {filtered.map((p) => (
                <Grid item key={p.id} xs={12} sm={6} md={4}>
                  <PostCard post={p} />
                </Grid>
              ))}
            </Grid>

            {/* Affiliate / Promo Box */}
            <Paper sx={{ p: 3, mt: 4, textAlign: 'center', background: '#f0fdf4' }}>
              <Typography variant="h6" gutterBottom>
                💡 Recommended Tool
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Looking to start your own blog? Get hosting + free domain with{" "}
                <a href="https://affiliate-link.com" target="_blank" rel="noreferrer">
                  Bluehost
                </a>{" "}
                (affiliate link).
              </Typography>
              <Button
                href="https://affiliate-link.com"
                target="_blank"
                variant="contained"
                color="success"
              >
                Get Hosting Now
              </Button>
            </Paper>
          </Grid>
        </Grid>

        {/* Footer */}
        <Divider sx={{ my: 4 }} />
        <Box component="footer" sx={{ py: 3, textAlign: 'center' }}>
          <Typography variant="body2">
            © {new Date().getFullYear()} Pro Blog — All rights reserved
          </Typography>
          <Box sx={{ mt: 1 }}>
            <a href="https://twitter.com" style={{ margin: "0 8px" }}>Twitter</a>
            <a href="https://facebook.com" style={{ margin: "0 8px" }}>Facebook</a>
            <a href="https://instagram.com" style={{ margin: "0 8px" }}>Instagram</a>
          </Box>
        </Box>
      </Container>
    </>
  );
}
