import React from "react";
import { Typography, Box, Container, Paper, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Privacy() {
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
      <Container maxWidth="md">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: "white",
          }}
        >
          <Typography variant="h4" gutterBottom align="center">
            Privacy Policy
          </Typography>

          <Typography paragraph>
            Your privacy is very important to us. This policy explains how we handle and protect your personal information when you use our website and services.
          </Typography>

          <Typography variant="h6" gutterBottom>
            1. Information We Collect
          </Typography>
          <Typography paragraph>
            When you submit the contact form, we may collect your name, email address, and the content of your message.  
            We only use this information to respond to your inquiries.
          </Typography>

          <Typography variant="h6" gutterBottom>
            2. How We Use Your Information
          </Typography>
          <Typography paragraph>
            - To reply to your inquiries and provide support. <br />
            - To improve our services and website. <br />
            - To ensure a secure and smooth experience.
          </Typography>

          <Typography variant="h6" gutterBottom>
            3. Data Protection
          </Typography>
          <Typography paragraph>
            We take appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
          </Typography>

          <Typography variant="h6" gutterBottom>
            4. Sharing of Information
          </Typography>
          <Typography paragraph>
            We do not sell, trade, or share your personal data with third parties, except when required by law.
          </Typography>

          <Typography variant="h6" gutterBottom>
            5. Your Rights
          </Typography>
          <Typography paragraph>
            You have the right to access, update, or request deletion of your personal information at any time by contacting us directly.
          </Typography>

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
