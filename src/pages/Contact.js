import React from "react";
import { TextField, Button, Typography, Box, Container, Paper } from "@mui/material";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f9f9f9", // light background color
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
          }}
        >
          <Typography variant="h4" gutterBottom align="center">
            Contact Us
          </Typography>

          <form
            action="https://formspree.io/f/myzdagya"
            method="POST"
          >
            <TextField
              label="Name"
              name="name"
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Message"
              name="message"
              fullWidth
              margin="normal"
              multiline
              rows={4}
              required
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              Send
            </Button>
          </form>

          {/* Back button */}
          <Box textAlign="center" sx={{ mt: 3 }}>
            <Button
              component={Link}
              to="/"
              variant="outlined"
              color="secondary"
            >
              Back to Home
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
