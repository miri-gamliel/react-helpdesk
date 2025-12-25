import { Box, Typography, Container, Paper } from "@mui/material";
import Role from "../components/role";

export default function AdminSystemPage() {
  return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            System Management
          </Typography>
          <Typography variant="body1" color="textSecondary">
            System configuration and management interface coming soon...
          </Typography>
          <Box sx={{ mt: 4 }}>
            <Typography variant="body2" color="textSecondary">
              Here you can manage system settings, statuses, priorities, and other system configurations.
            </Typography>
          </Box>
        </Paper>
      </Container>
  );
}
