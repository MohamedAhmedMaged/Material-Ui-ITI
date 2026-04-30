import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Grid,
  Divider,
  Stack,
  IconButton,
} from "@mui/material";
import {
  FavoriteBorder,
  Facebook,
  Instagram,
  Twitter,
} from "@mui/icons-material";

// البيانات الأساسية مع صور محددة
const navItems = ["Home", "Menu", "Story", "Reservations"];

const menuItems = [
  {
    title: "Grilled Salmon",
    desc: "Atlantic salmon, lemon butter sauce, asparagus.",
    price: "$28",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600",
  },
  {
    title: "Pasta Carbonara",
    desc: "Homemade pasta, guanciale, pecorino, black pepper.",
    price: "$22",
    img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=600",
  },
  {
    title: "Signature Steak",
    desc: "Prime ribeye, truffle mash, rosemary butter.",
    price: "$45",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
  },
];

function App() {
  return (
    <Box sx={{ bgcolor: "#0a0a0a", color: "#fff", minHeight: "100vh" }}>
      {/* Navbar - Modern Transparent */}
      <AppBar
        position="fixed"
        sx={{
          background: "rgba(10, 10, 10, 0.8)",
          backdropFilter: "blur(10px)",
          boxShadow: "none",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Container>
          <Toolbar sx={{ justifyContent: "space-between", height: 80 }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: 900, letterSpacing: 3, color: "#d4af37" }}
            >
              LUXE.
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
              {navItems.map((item) => (
                <Button
                  key={item}
                  sx={{
                    color: "#eee",
                    fontWeight: 500,
                    "&:hover": { color: "#d4af37" },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            <Button
              variant="outlined"
              sx={{
                color: "#d4af37",
                borderColor: "#d4af37",
                borderRadius: 0,
                px: 3,
              }}
            >
              Book Now
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section - Split Layout Feel */}
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 30%, transparent 100%), url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1600')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container>
          <Box sx={{ maxWidth: 600 }}>
            <Typography
              variant="overline"
              sx={{ color: "#d4af37", letterSpacing: 4 }}
            >
              ESTABLISHED 1998
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "3rem", md: "5rem" },
                mb: 2,
              }}
            >
              Fine <span style={{ color: "#d4af37" }}>Dining</span> Experience
            </Typography>
            <Typography
              variant="h6"
              sx={{ mb: 5, color: "#aaa", fontWeight: 300 }}
            >
              Where culinary art meets exceptional taste. Every dish tells a
              story of passion and fresh ingredients.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#d4af37",
                  color: "#000",
                  px: 4,
                  py: 1.5,
                  borderRadius: 0,
                  fontWeight: "bold",
                  "&:hover": { bgcolor: "#fff" },
                }}
              >
                Explore Menu
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Menu Section - Cards with Minimal Style */}
      <Container sx={{ py: 15 }}>
        <Box textAlign="center" mb={10}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
            Chef's Specialities
          </Typography>
          <Divider
            sx={{ width: 60, height: 4, bgcolor: "#d4af37", mx: "auto", mb: 2 }}
          />
        </Box>

        <Grid container spacing={6}>
          {menuItems.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  bgcolor: "transparent",
                  color: "#fff",
                  boxShadow: "none",
                  border: "1px solid rgba(255,255,255,0.05)",
                  transition: "0.4s",
                  "&:hover": { borderColor: "#d4af37" },
                }}
              >
                <Box sx={{ overflow: "hidden" }}>
                  <CardMedia
                    component="img"
                    height="350"
                    image={item.img}
                    sx={{
                      transition: "0.6s",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                  />
                </Box>
                <CardContent sx={{ px: 0, pt: 3 }}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="h6" sx={{ color: "#d4af37" }}>
                      {item.price}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: "#777", mt: 1 }}>
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Contact Section - Modern Glassmorphism */}
      <Box sx={{ bgcolor: "#0f0f0f", py: 15 }}>
        <Container>
          <Grid container spacing={10}>
            <Grid item xs={12} md={5}>
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 3 }}>
                Let's Table <br /> A Conversation
              </Typography>
              <Typography sx={{ color: "#777", mb: 5 }}>
                Have a special request or want to book a private event? Reach
                out to our concierge team.
              </Typography>
              <Stack spacing={2}>
                <Typography>📍 123 Luxury Street, New York, NY</Typography>
                <Typography>📞 +1 (555) 000-1234</Typography>
                <Typography>✉️ hello@luxe-dining.com</Typography>
              </Stack>
            </Grid>

            <Grid item xs={12} md={7}>
              <Box sx={{ p: 5, border: "1px solid rgba(255,255,255,0.1)" }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Name"
                      variant="standard"
                      InputLabelProps={{ style: { color: "#777" } }}
                      inputProps={{ style: { color: "#fff" } }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      variant="standard"
                      InputLabelProps={{ style: { color: "#777" } }}
                      inputProps={{ style: { color: "#fff" } }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message"
                      multiline
                      rows={3}
                      variant="standard"
                      InputLabelProps={{ style: { color: "#777" } }}
                      inputProps={{ style: { color: "#fff" } }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        bgcolor: "#d4af37",
                        color: "#000",
                        py: 2,
                        borderRadius: 0,
                        fontWeight: "bold",
                      }}
                    >
                      SEND INQUIRY
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          py: 5,
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Stack
          direction="row"
          justifyContent="center"
          spacing={2}
          sx={{ mb: 3 }}
        >
          <IconButton sx={{ color: "#d4af37" }}>
            <Facebook />
          </IconButton>
          <IconButton sx={{ color: "#d4af37" }}>
            <Instagram />
          </IconButton>
          <IconButton sx={{ color: "#d4af37" }}>
            <Twitter />
          </IconButton>
        </Stack>
        <Typography variant="body2" sx={{ color: "#444" }}>
          © 2026 LUXE RESTAURANT. ALL RIGHTS RESERVED.
        </Typography>
      </Box>
    </Box>
  );
}

export default App;
