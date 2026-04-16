import React from "react";
import { Box, Typography, IconButton } from "@mui/material";

import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#0f172a",
        color: "#fff",
        px: 2,
        py: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap"
      }}
    >
      {/* Left: Icons */}
      <Box>
        <IconButton sx={{ color: "#fff", p: 0.5 }}>
          <InstagramIcon fontSize="small" />
        </IconButton>
        <IconButton sx={{ color: "#fff", p: 0.5 }}>
          <LinkedInIcon fontSize="small" />
        </IconButton>
        <IconButton sx={{ color: "#fff", p: 0.5 }}>
          <EmailIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Center: Name */}
      <Typography variant="body2" sx={{ textAlign: "center" }}>
        Developed & Maintained by <b>Apurv Bhargav</b>
      </Typography>

      {/* Right: Copyright */}
      <Typography variant="caption">
        © 2026–2027 All Rights Reserved
      </Typography>
    </Box>
  );
};

export default Footer;