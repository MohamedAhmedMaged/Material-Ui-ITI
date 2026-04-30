import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Container,
} from "@mui/material";

import img1 from "./assets/1.png";
import img2 from "./assets/2.png";
import img3 from "./assets/3.png";

const cards = [
  { id: 1, img: img1, title: "Spider Card 1" },
  { id: 2, img: img2, title: "Spider Card 2" },
  { id: 3, img: img3, title: "Spider Card 3" },
  { id: 4, img: img1, title: "Spider Card 4" },
  { id: 5, img: img2, title: "Spider Card 5" },
  { id: 6, img: img3, title: "Spider Card 6" },
];

export default function SpiderUI() {
  return (
    <Box
      sx={{
        backgroundColor: "#080808",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <AppBar
        position="static"
        sx={{ background: "transparent", boxShadow: "none", pt: 2 }}
      >
        <Toolbar sx={{ justifyContent: "space-between", px: "10% !important" }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", letterSpacing: "1px" }}
          >
            SpiderUI
          </Typography>
          <Button variant="text" sx={{ color: "white", fontWeight: "bold" }}>
            LOGIN
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          py: 10,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          background: "radial-gradient(circle, #3a0000 0%, #080808 70%)",
        }}
      >
        <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
          Welcome
        </Typography>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(45deg, #f50057 90%)",
            borderRadius: "5px",
            px: 4,
            fontWeight: "bold",
          }}
        >
          GET STARTED
        </Button>
      </Box>

      <Container sx={{ mt: 2, pb: 8 }} maxWidth="lg">
        <Grid container spacing={3}>
          {cards.map((card) => (
            <Grid item xs={4} key={card.id}>
              <Card
                sx={{
                  backgroundColor: "#121212",
                  color: "white",
                  borderRadius: 2,
                  border: "1px solid #222",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    borderColor: "#ff416c",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={card.img}
                  sx={{ p: 1, borderRadius: "15px" }}
                />
                <CardContent sx={{ pt: 0 }}>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {card.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="gray"
                    sx={{ fontSize: "0.8rem" }}
                  >
                    Creative modern UI design with hover animation.
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
                      fontWeight: "bold",
                    }}
                  >
                    EXPLORE
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box
        sx={{
          background: "linear-gradient(90deg, #00d2ff 0%, #3a7bd5 100%)",
          py: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
        }}
      >
        {[
          { title: "Speed", icon: "⚡" },
          { title: "Design", icon: "🎨" },
          { title: "Responsive", icon: "📱" },
        ].map((item) => (
          <Box key={item.title} sx={{ textAlign: "center" }}>
            <Typography variant="h6" fontWeight="bold">
              {item.title} {item.icon}
            </Typography>
            <Typography variant="body2">
              Amazing experience with modern UI
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          textAlign: "center",
          py: 8,
          background: "linear-gradient(90deg, #8e2de2, #4a00e0)",
        }}
      >
        <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
          Ready to build something awesome?
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "black",
            color: "white",
            px: 5,
            borderRadius: "20px",
            "&:hover": { bgcolor: "#333" },
          }}
        >
          JOIN NOW
        </Button>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          py: 2,
          backgroundColor: "#000",
          borderTop: "1px solid #111",
        }}
      >
        <Typography variant="caption" color="gray">
          © 2026 SpiderUI — Built with ❤️ using MUI
        </Typography>
      </Box>
    </Box>
  );
}
