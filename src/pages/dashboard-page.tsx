import  { Container, Box, Typography, Stack, Button, Avatar, Card, CardActionArea, CardContent, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { ConfirmationNumberOutlined, AddCircleOutline, PeopleAltOutlined } from "@mui/icons-material";
export default function DashboardPage(){
  const { state } = useAuth();
  const navigate = useNavigate();

  const role = state.user?.role;
  const name = state.user?.name;
const actions = [
    {
      title: "View Tickets",
      desc: "Manage and track existing support requests",
      icon: <ConfirmationNumberOutlined fontSize="large" />,
      path: "/tickets",
      color: "#1a237e",
      show: true,
    },
    {
      title: "Create New Ticket",
      desc: "Submit a new request for assistance",
      icon: <AddCircleOutline fontSize="large" />,
      path: "/tickets/new",
      color: "#00bcd4",
      show: role === "customer",
    },
    {
      title: "Manage Users",
      desc: "Admin control panel for user permissions",
      icon: <PeopleAltOutlined fontSize="large" />,
      path: "/admin/users",
      color: "#455a64",
      show: role === "admin",
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      {/* Header Section */}
      <Box sx={{ mb: 6, textAlign: "left" }}>
        <Typography variant="h3" fontWeight="800" color="primary" gutterBottom>
          Hello{name ? `, ${name}` : ""}!
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ opacity: 0.8 }}>
          Welcome to the Helpdesk Portal. What would you like to do today?
        </Typography>
      </Box>

      {/* Stats/Quick Actions Grid */}
      <Grid container spacing={3}>
        {actions
          .filter((action) => action.show)
          .map((action, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 12px 20px rgba(0,0,0,0.1)',
                    borderColor: 'primary.main',
                  }
                }}
              >
                <CardActionArea 
                  onClick={() => navigate(action.path)}
                  sx={{ height: '100%', p: 2 }}
                >
                  <CardContent>
                    <Avatar 
                      sx={{ 
                        bgcolor: `${action.color}15`, 
                        color: action.color,
                        width: 60,
                        height: 60,
                        mb: 2
                      }}
                    >
                      {action.icon}
                    </Avatar>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {action.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {action.desc}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
}