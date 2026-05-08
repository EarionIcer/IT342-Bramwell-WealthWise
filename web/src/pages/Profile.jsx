import { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Divider,
  Grid,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import {
  PersonOutline,
  Security,
  NotificationsNone,
} from "@mui/icons-material";

import AppLayout from "../layouts/AppLayout";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/SectionCard";
import { getProfile } from "../api/user";

const menuItems = [
  {
    key: "profile",
    label: "Profile Information",
    icon: <PersonOutline fontSize="small" />,
  },
  {
    key: "security",
    label: "Security",
    icon: <Security fontSize="small" />,
  },
  {
    key: "notifications",
    label: "Notifications",
    icon: <NotificationsNone fontSize="small" />,
  },
];

function MenuButton({ active, icon, label, onClick }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: 2,
        py: 1.5,
        borderRadius: 2,
        cursor: "pointer",
        color: active ? "#2563EB" : "#475569",
        bgcolor: active ? "#EFF6FF" : "transparent",
        fontWeight: active ? 600 : 500,
        transition: "0.2s",
        "&:hover": {
          bgcolor: active ? "#EFF6FF" : "#F8FAFC",
        },
      }}
    >
      {icon}
      <Typography fontSize={15}>{label}</Typography>
    </Box>
  );
}

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  const [profileForm, setProfileForm] = useState({
    username: "",
    email: "",
  });

  const [securityForm, setSecurityForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notificationsForm, setNotificationsForm] = useState({
    emailNotifications: true,
    budgetAlerts: true,
    transactionAlerts: false,
    weeklyReports: true,
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const email = localStorage.getItem("userEmail");

        if (!email) {
          setError("No user email found. Please log in again.");
          return;
        }

        const response = await getProfile(email);
        setProfile(response);

        setProfileForm({
          username: response?.username || "",
          email: response?.email || "",
        });
      } catch (err) {
        setError(err.message || "Failed to load profile");
      }
    }

    loadProfile();
  }, []);

  function handleProfileChange(e) {
    const { name, value } = e.target;
    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSecurityChange(e) {
    const { name, value } = e.target;
    setSecurityForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleNotificationChange(name) {
    setNotificationsForm((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  }

  function handleSaveProfile() {
    setSaved("Profile changes saved locally.");
    setTimeout(() => setSaved(""), 2500);
  }

  function handleSaveSecurity() {
    if (
      !securityForm.currentPassword ||
      !securityForm.newPassword ||
      !securityForm.confirmPassword
    ) {
      setError("Please fill in all password fields.");
      return;
    }

    if (securityForm.newPassword !== securityForm.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setError("");
    setSaved("Security settings saved locally.");
    setTimeout(() => setSaved(""), 2500);
  }

  function handleSaveNotifications() {
    setSaved("Notification preferences saved locally.");
    setTimeout(() => setSaved(""), 2500);
  }

  const initials = `${profileForm.username?.[0] || "U"}`.toUpperCase();

  return (
    <AppLayout>
      <PageHeader
        title="Profile"
        subtitle="Manage your account settings and preferences"
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error}
        </Alert>
      )}

      {saved && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
          {saved}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} lg={4}>
          <SectionCard sx={{ height: "100%" }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  bgcolor: "#DBEAFE",
                  color: "#2563EB",
                  fontWeight: 700,
                  fontSize: 20,
                }}
              >
                {initials}
              </Avatar>

              <Box>
                <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#0F172A" }}>
                  {profile?.username || "User"}
                </Typography>
                <Typography sx={{ color: "#64748B", fontSize: 14 }}>
                  {profile?.email || "No email available"}
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={1}>
              {menuItems.map((item) => (
                <MenuButton
                  key={item.key}
                  active={activeTab === item.key}
                  icon={item.icon}
                  label={item.label}
                  onClick={() => setActiveTab(item.key)}
                />
              ))}
            </Stack>
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={8}>
          {activeTab === "profile" && (
            <SectionCard title="Profile Information">
              <Grid container spacing={2.5}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Username"
                    name="username"
                    value={profileForm.username}
                    onChange={handleProfileChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    value={profileForm.email}
                    onChange={handleProfileChange}
                  />
                </Grid>
              </Grid>

              <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  onClick={handleSaveProfile}
                  sx={{
                    bgcolor: "#2563EB",
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 3,
                    px: 3,
                    py: 1.2,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#1D4ED8",
                      boxShadow: "none",
                    },
                  }}
                >
                  Save Changes
                </Button>
              </Stack>
            </SectionCard>
          )}

          {activeTab === "security" && (
            <SectionCard title="Security Settings">
              <Typography sx={{ color: "#64748B", fontSize: 14, mb: 3 }}>
                Update your password to keep your account secure.
              </Typography>

              <Grid container spacing={2.5}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    type="password"
                    label="Current Password"
                    name="currentPassword"
                    value={securityForm.currentPassword}
                    onChange={handleSecurityChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    type="password"
                    label="New Password"
                    name="newPassword"
                    value={securityForm.newPassword}
                    onChange={handleSecurityChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    type="password"
                    label="Confirm New Password"
                    name="confirmPassword"
                    value={securityForm.confirmPassword}
                    onChange={handleSecurityChange}
                  />
                </Grid>
              </Grid>

              <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  onClick={handleSaveSecurity}
                  sx={{
                    bgcolor: "#2563EB",
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 3,
                    px: 3,
                    py: 1.2,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#1D4ED8",
                      boxShadow: "none",
                    },
                  }}
                >
                  Update Password
                </Button>
              </Stack>
            </SectionCard>
          )}

          {activeTab === "notifications" && (
            <SectionCard title="Notification Preferences">
              <Stack spacing={2.5}>
                {[
                  {
                    key: "emailNotifications",
                    title: "Email Notifications",
                    subtitle: "Receive account updates by email",
                  },
                  {
                    key: "budgetAlerts",
                    title: "Budget Alerts",
                    subtitle: "Get notified when you approach budget limits",
                  },
                  {
                    key: "transactionAlerts",
                    title: "Transaction Alerts",
                    subtitle: "Be notified when new transactions are added",
                  },
                  {
                    key: "weeklyReports",
                    title: "Weekly Reports",
                    subtitle: "Receive a weekly financial summary",
                  },
                ].map((item, index) => (
                  <Box key={item.key}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box>
                        <Typography sx={{ fontWeight: 600, color: "#0F172A" }}>
                          {item.title}
                        </Typography>
                        <Typography sx={{ color: "#64748B", fontSize: 14 }}>
                          {item.subtitle}
                        </Typography>
                      </Box>

                      <Switch
                        checked={notificationsForm[item.key]}
                        onChange={() => handleNotificationChange(item.key)}
                      />
                    </Stack>

                    {index !== 3 && <Divider sx={{ mt: 2.5 }} />}
                  </Box>
                ))}
              </Stack>

              <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  onClick={handleSaveNotifications}
                  sx={{
                    bgcolor: "#2563EB",
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 3,
                    px: 3,
                    py: 1.2,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#1D4ED8",
                      boxShadow: "none",
                    },
                  }}
                >
                  Save Preferences
                </Button>
              </Stack>
            </SectionCard>
          )}
        </Grid>
      </Grid>
    </AppLayout>
  );
}