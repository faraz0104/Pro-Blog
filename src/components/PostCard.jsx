import React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <Card sx={{ transition: 'transform .18s ease, box-shadow .18s ease', '&:hover': { transform: 'translateY(-6px)', boxShadow: 6 } }}>
      <CardMedia component="img" height="180" image={post.img} alt={post.title} />
      <CardContent>
        <Typography variant="h6" component="div" gutterBottom>{post.title}</Typography>
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>{post.date}</Typography>
        <Typography variant="body2" color="text.secondary">{post.excerpt}</Typography>
      </CardContent>
      <CardActions>
        <Box sx={{ flex: 1 }} />
       <Link to={`/post/${post.id}`} style={{ textDecoration: "none" }}>
  <button>See More</button>
</Link>
      </CardActions>
    </Card>
  );
}
