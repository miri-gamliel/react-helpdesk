import { AppBar, Toolbar, Box, Avatar, Typography, Stack, Button, Menu, Divider, MenuItem, ListItemIcon } from "@mui/material";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authContext";
import DashboardIcon from '@mui/icons-material/Dashboard';
import TicketIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SettingsIcon from '@mui/icons-material/Settings';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
export default function Header() {
  const { state, dispatch } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // לצורך זיהוי הדף הפעיל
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

  // פונקציית עזר לבדיקה אם נתיב פעיל
  const isActive = (path: string) => location.pathname === path;

  // עיצוב כפתורי ניווט
  const navButtonStyle = (path: string) => ({
    textTransform: "none",
    fontSize: "0.9rem",
    fontWeight: isActive(path) ? 700 : 500,
    px: 2,
    color: "#fff",
    opacity: isActive(path) ? 1 : 0.8,
    backgroundColor: isActive(path) ? "rgba(255,255,255,0.1)" : "transparent",
    borderBottom: isActive(path) ? "3px solid #00bcd4" : "3px solid transparent",
    borderRadius: "4px 4px 0 0",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.15)",
      opacity: 1
    }
  });

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #1a237e 0%, #121858 100%)", // Navy Blue gradient
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(8px)", // אפקט זכוכית עדין
        zIndex: (theme) => theme.zIndex.drawer + 1,
        top: 0,
        left: 0,
        right: 0
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", minHeight: "70px" }}>
        
        {/* === Left Side: Branding === */}
        <Box 
          onClick={() => navigate("/")} 
          sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }}
        >
          <Avatar 
            sx={{ 
              bgcolor: "#00bcd4", // Cyan Brand Color
              width: 40, 
              height: 40,
              boxShadow: "0 0 10px rgba(0, 188, 212, 0.4)"
            }}
          >
            <ConfirmationNumberIcon sx={{ color: "#fff" }} />
          </Avatar>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.5px",
                color: "#fff"
              }}
            >
              HELPDESK
            </Typography>
            <Typography variant="caption" sx={{ color: "#00bcd4", letterSpacing: "1px", fontWeight: 600 }}>
              PORTAL
            </Typography>
          </Box>
        </Box>

        {/* === Center: Navigation === */}
        {state.user && (
          <Stack direction="row" spacing={1} sx={{ height: "100%", alignItems: "center" }}>
            <Button
              startIcon={<DashboardIcon />}
              onClick={() => navigate("/dashboard")}
              sx={navButtonStyle("/dashboard")}
            >
              Dashboard
            </Button>
            
            <Button
              startIcon={<TicketIcon />}
              onClick={() => navigate("/tickets")}
              sx={navButtonStyle("/tickets")}
            >
              Tickets
            </Button>

            {state.user.role === "admin" && (
              <>
                <Box sx={{ width: "1px", height: "24px", bgcolor: "rgba(255,255,255,0.2)", mx: 1 }} />
                
                <Button
                  startIcon={<AdminPanelSettingsIcon />}
                  onClick={() => navigate("/admin/users")}
                  sx={navButtonStyle("/admin/users")}
                >
                  Users
                </Button>
                
                <Button
                  startIcon={<SettingsIcon />}
                  onClick={() => navigate("/admin/system")}
                  sx={navButtonStyle("/admin/system")}
                >
                  System
                </Button>
              </>
            )}
          </Stack>
        )}

        {/* === Right Side: User Profile === */}
        {state.user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Button 
              onClick={handleMenuOpen}
              sx={{ 
                textTransform: 'none', 
                color: '#fff',
                borderRadius: '50px',
                pl: 0.5,
                pr: 2,
                py: 0.5,
                transition: '0.2s',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
               <Avatar 
                sx={{ 
                  width: 34, 
                  height: 34, 
                  bgcolor: 'rgba(255,255,255,0.2)',
                  fontSize: '0.9rem',
                  mr: 1.5
                }}
              >
                {state.user.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box sx={{ textAlign: 'left', display: { xs: 'none', md: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                  {state.user.name}
                </Typography>
                <Typography variant="caption" sx={{ color: '#00bcd4', opacity: 0.9 }}>
                  {state.user.role.toUpperCase()}
                </Typography>
              </Box>
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              onClick={handleMenuClose}
              PaperProps={{
                elevation: 0,
                sx: {
                  overflow: 'visible',
                  filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                  mt: 1.5,
                  minWidth: 200,
                  '&:before': {
                    content: '""',
                    display: 'block',
                    position: 'absolute',
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: 'background.paper',
                    transform: 'translateY(-50%) rotate(45deg)',
                    zIndex: 0,
                  },
                },
              }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <Box sx={{ px: 2, py: 1.5 }}>
                 <Typography variant="subtitle2" noWrap>
                   Signed in as
                 </Typography>
                 <Typography variant="body2" color="text.secondary" noWrap>
                   {state.user.email}
                 </Typography>
              </Box>
              <Divider />
              
              <MenuItem onClick={handleMenuClose}>
                <ListItemIcon>
                  <PersonIcon fontSize="small" />
                </ListItemIcon>
                My Profile
              </MenuItem>
              
              <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" color="error" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}