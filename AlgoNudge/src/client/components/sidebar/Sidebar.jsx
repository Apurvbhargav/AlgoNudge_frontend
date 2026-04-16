import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Box,
  Typography,
  Divider
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import ChatIcon from "@mui/icons-material/Chat";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 220;
const collapsedWidth = 70;

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{ display: "flex" }}>
      
      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: open ? drawerWidth : collapsedWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : collapsedWidth,
            transition: "width 0.3s",
            overflowX: "hidden",
            backgroundColor: "#0f172a",
            color: "#fff"
          }
        }}
      >
        
        {/* Top Section */}
        <Box sx={{ display: "flex", alignItems: "center", p: 1, justifyContent: open ? "space-between" : "center" }}>
          
          {open && (
            <Typography variant="h6" sx={{ pl: 1 }}>
              
            </Typography>
          )}

          <IconButton onClick={toggleDrawer} sx={{ color: "#fff" }}>
            <MenuIcon />
          </IconButton>
        </Box>

        <Divider sx={{ bgcolor: "#334155" }} />

        {/* Menu Items */}
        <List>
          <ListItemButton>
            <ListItemIcon sx={{ color: "#fff" }}>
              <HomeIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Home" />}
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon sx={{ color: "#fff" }}>
              <ChatIcon />
            </ListItemIcon>
            {open && <ListItemText primary="New Chat" />}
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon sx={{ color: "#fff" }}>
              <HistoryIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Previous Chats" />}
          </ListItemButton>
        </List>

        {/* Push Logout to Bottom */}
        <Box sx={{ flexGrow: 1 }} />

        <Divider sx={{ bgcolor: "#334155" }} />

        {/* Logout */}
        <List>
          <ListItemButton>
            <ListItemIcon sx={{ color: "#fff" }}>
              <LogoutIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Logout" />}
          </ListItemButton>
        </List>
      </Drawer>
    </Box>
  );
};

export default Sidebar;