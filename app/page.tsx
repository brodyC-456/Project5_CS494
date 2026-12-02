"use client";

import Image from "next/image";
import Link from "next/link";
import { Box, Button, Typography, Container } from "@mui/material";
import Navbar from "@/components/navbar";
import Map from "@/data/map.png";

export default function Home() {
  return (
    <main>
      <Navbar/>
      <Container maxWidth="md">
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 3,
            pt: 0,
            pb: 4,
          }}
        >
          <Typography variant="h3" sx={{ 'fontWeight': 'bold' }}>
            Welcome to TripRoutr!
          </Typography>

          <Typography variant="h6" color="text.secondary">
            Plan your next adventure!
          </Typography>

          <Image
            src={Map}
            alt="Road trip map"
            width={500}
            height={350}
            style={{
              objectFit: "contain",
              maxWidth: "100%",
              height: "auto",
            }}
          />

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <Button
              component={Link}
              href="/create-new"
              variant="contained"
              size="large"
            >
              Create New Trip
            </Button>

            <Button
              component={Link}
              href="/my-trips"
              variant="outlined"
              size="large"
            >
              My Trips
            </Button>
          </Box>
        </Box>
      </Container>
    </main>
  );
}
