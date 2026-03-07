import { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  Stack
} from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: ""
  });

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!validatePassword(form.password)) {
      alert("Password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
      return;
    }
    const success = await register(form.email, form.username, form.password);
    if (success) {
      alert("Registered successfully!");
      navigate("/login");
    } else {
      alert("Registration failed");
    }
  };

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F8FAFC", // brand background
        p: 2
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 4,
          boxShadow: "0 20px 45px rgba(0,0,0,0.1)"
        }}
      >
        <CardContent sx={{ p: 5 }}>
          {/* Header */}
          <Stack spacing={1} alignItems="center" mb={3}>
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ color: "#1E293B" }} // deep navy
            >
              WealthWise
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "#64748B" }} // slate
            >
              Create your account to start tracking your finances
            </Typography>
          </Stack>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              <TextField
                label="Email Address"
                type="email"
                fullWidth
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <TextField
                label="Username"
                fullWidth
                required
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
              />

              <TextField
                label="Password"
                type="password"
                fullWidth
                required
                helperText="8+ chars with uppercase, lowercase, number & symbol"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />

              <TextField
                label="Confirm Password"
                type="password"
                fullWidth
                required
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  py: 1.4,
                  fontWeight: "bold",
                  backgroundColor: "#4F46E5", // violet brand color
                  boxShadow: "0 10px 20px rgba(79,70,229,0.3)",
                  "&:hover": {
                    backgroundColor: "#4338CA"
                  }
                }}
              >
                Register
              </Button>

              <Button
                variant="text"
                sx={{ color: "#0891B2", fontWeight: 500 }} // teal for link
                onClick={() => navigate("/login")}
              >
                Already have an account? Login
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
