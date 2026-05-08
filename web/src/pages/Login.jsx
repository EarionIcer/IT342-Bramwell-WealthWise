import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Alert,
  CircularProgress
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";

import { login } from "../api/auth";

export default function Login() {

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {

      setLoading(true);

      const response = await login({
        email,
        password
      });

      localStorage.setItem("token", response.token);
      localStorage.setItem("userEmail", email);
      navigate("/dashboard");

    } catch (err) {

      setError(err.message || "Login failed");

    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2
      }}
    >

      <Card sx={{ maxWidth: 420, width: "100%" }}>

        <CardContent>

          <Typography
            variant="h5"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            WealthWise Login
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{ mb: 3 }}
          >
            Sign in to manage your finances
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>

            <TextField
              label="Email Address"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">

                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>

                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
              disabled={loading}
            >

              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Sign In"
              )}

            </Button>

          </form>

          <Box sx={{ textAlign: "center", mt: 3 }}>

            <Typography variant="body2">
              Don't have an account?{" "}
              <Link to="/register">
                Register
              </Link>
            </Typography>

            <Typography variant="body2" sx={{ mt: 1 }}>
              <Link to="/forgot-password">
                Forgot password?
              </Link>
            </Typography>

          </Box>

        </CardContent>

      </Card>

    </Box>
  );
}