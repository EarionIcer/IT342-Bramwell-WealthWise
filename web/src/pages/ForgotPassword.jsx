import { Box, Card, CardContent, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3
      }}
    >
      <Card sx={{ maxWidth: 420, width: "100%" }}>
        <CardContent>
          <Stack spacing={3} alignItems="center">

            <Typography variant="h5" fontWeight="bold">
              Forgot Password
            </Typography>

            <Typography color="text.secondary" textAlign="center">
              Password reset is not implemented yet.
              Please contact support or try again later.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/login")}
            >
              Back to Login
            </Button>

          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}