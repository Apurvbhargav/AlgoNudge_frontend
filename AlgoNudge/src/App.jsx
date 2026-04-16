import React from "react";
import Header from "../src/client/components/header/Header.jsx";
import Sidebar from "../src/client/components/sidebar/Sidebar.jsx"; 
import Footer from "../src/client/components/footer/Footer.jsx";
import HomeContent from "../src/client/containers/home/HomeContent.jsx";

import { Box } from "@mui/material";

function App() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        
        <Header />

        {/* 🔥 THIS IS THE FIX */}
        <Box sx={{ flexGrow: 1 }}>
          <HomeContent />
        </Box>

        <Footer />

      </Box>
    </Box>
  );
}

export default App;