import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button
} from "@mui/material";

const HomeContent = () => {
  return (
    <Box sx={{ p: 3, width: "100%", maxWidth: "1200px" }}>
      
      <Grid container spacing={4} alignItems="center">
        
        {/* LEFT SIDE */}
        <Grid item xs={12} md={6}>
          
          {/* Heading */}
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
            Welcome to AlgoNudge 🚀
          </Typography>

          <Typography variant="body1" sx={{ mb: 3, color: "#555" }}>
            Your AI-powered DSA mentor that helps you think, not just solve.
            Learn step-by-step, get guided hints, and build real problem-solving skills.
          </Typography>

          {/* Cards */}
          <Grid container spacing={2}>
            
            {/* Card 1 */}
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6
                  }
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    Guided Problem Solving
                  </Typography>
                  <Typography variant="body2">
                    Instead of giving you direct answers, AlgoNudge works like a real mentor.
                    It breaks problems into smaller thinking steps, asks the right questions,
                    and helps you discover the solution on your own—just like in real interviews.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Card 2 */}
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6
                  }
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    Smart Hint System
                  </Typography>
                  <Typography variant="body2">
                    Stuck on a problem? Get structured, multi-level hints—from high-level ideas
                    to detailed guidance. You stay in control of how much help you need,
                    without losing the learning experience.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Card 3 */}
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6
                  }
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    Code Review & Optimization
                  </Typography>
                  <Typography variant="body2">
                    Submit your solution and get instant feedback on logic, edge cases,
                    and time complexity. AlgoNudge helps you refine your approach and
                    think like an interviewer expects.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

          </Grid>

          {/* CTA */}
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "#6366f1",
                borderRadius: 2,
                px: 4,
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#4f46e5"
                }
              }}
            >
              Start Solving 🚀
            </Button>
          </Box>

        </Grid>

       

      </Grid>
    </Box>
  );
};

export default HomeContent;