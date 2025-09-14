import React from "react";
import { Typography, Box, Container, Paper, Avatar, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f9f9f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: "white",
            textAlign: "center",
          }}
        >
          {/* Profile Image */}
          <Avatar
            alt="Profile Picture"
            src="/profile.jpg" // replace with your image path
            sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
          />

          {/* Title */}
          <Typography variant="h4" gutterBottom>
            About Me
          </Typography>

          {/* Intro Text */}
          <Typography paragraph>
            Hi, I’m <strong>Faraz</strong>, the creator of <strong>Pro Blog</strong>.  
            I’m passionate about sharing knowledge on <em>technology, lifestyle, and innovation</em>.  
            My goal is to inspire people with practical insights, tutorials, and stories from my journey.
          </Typography>

          <Typography paragraph>
            When I’m not writing, I enjoy exploring new tech, working on side projects, and connecting with like-minded people.  
            I believe in continuous learning and building communities that grow together.
          </Typography>

          {/* Back Button */}
          <Button
            component={Link}
            to="/"
            variant="outlined"
            color="secondary"
            sx={{ mt: 2 }}
          >
            Back to Home
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
