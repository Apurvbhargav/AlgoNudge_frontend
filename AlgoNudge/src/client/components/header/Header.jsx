import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  IconButton
} from "@mui/material";

const Header = () => {
  const userName = "Apurv"; // later you can make it dynamic

  return (
    <AppBar position="static" elevation={1} sx={{ backgroundColor: "#0f172a" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* Left: App Name */}
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          AlgoNudge
        </Typography>

        {/* Right: User Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body1">
            {userName}
          </Typography>

          <IconButton>
            <Avatar sx={{ bgcolor: "#6366f1" }}>
              {userName.charAt(0)}
            </Avatar>
          </IconButton>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Header;