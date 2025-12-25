import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Menu,
  MenuItem,
  Box,
  Chip,
  Stack
} from "@mui/material";
import { useState } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import TicketIcon from "@mui/icons-material/Assignment";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

export default function Header() {
  const { state, dispatch } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    handleMenuClose();
    navigate("/login");
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  const handleTickets = () => {
    navigate("/tickets");
  };

  const handleManageUsers = () => {
    navigate("/admin/users");
  };

  const handleManageSystem = () => {
    navigate("/admin/system");
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(135deg, #1e3a8a 0%, #1f2937 100%)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left side: App Name */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            letterSpacing: "0.5px",
            display: "flex",
            alignItems: "center",
            gap: 1
          }}
        >
          <span style={{ fontSize: "1.5rem" }}>🎫</span>
          Helpdesk System
        </Typography>

        {/* Center: Navigation Links */}
        {state.user && (
          <Stack direction="row" spacing={2}>
            <Button
              color="inherit"
              startIcon={<DashboardIcon />}
              onClick={handleDashboard}
              sx={{
                textTransform: "none",
                fontSize: "0.95rem",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
              }}
            >
              Dashboard
            </Button>
            <Button
              color="inherit"
              startIcon={<TicketIcon />}
              onClick={handleTickets}
              sx={{
                textTransform: "none",
                fontSize: "0.95rem",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
              }}
            >
              Tickets
            </Button>

            {/* Admin Menu */}
            {state.user.role === "admin" && (
              <>
                <Button
                  color="inherit"
                  startIcon={<AdminPanelSettingsIcon />}
                  onClick={handleManageUsers}
                  sx={{
                    textTransform: "none",
                    fontSize: "0.95rem",
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
                  }}
                >
                  Users
                </Button>
                <Button
                  color="inherit"
                  sx={{
                    textTransform: "none",
                    fontSize: "0.95rem",
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
                  }}
                  onClick={handleManageSystem}
                >
                  System
                </Button>
              </>
            )}
          </Stack>
        )}

        {/* Right side: User Menu */}
        {state.user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Chip
              icon={<AccountCircleIcon />}
              label={`${state.user.name} (${state.user.role})`}
              onClick={handleMenuOpen}
              sx={{
                backgroundColor: "rgba(255,255,255,0.2)",
                color: "#fff",
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.3)"
                }
              }}
            />
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem disabled sx={{ color: "#666", fontSize: "0.85rem" }}>
                {state.user.email}
              </MenuItem>
              <MenuItem disabled sx={{ color: "#666", fontSize: "0.85rem" }}>
                Role: {state.user.role.charAt(0).toUpperCase() + state.user.role.slice(1)}
              </MenuItem>
              <MenuItem
                onClick={handleLogout}
                sx={{
                  color: "#d32f2f",
                  "&:hover": { backgroundColor: "#ffebee" }
                }}
              >
                Logout
              </MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}