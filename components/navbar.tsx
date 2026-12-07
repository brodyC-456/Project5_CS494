"use client";

import Link from "next/link";
import { AppBar, Toolbar, Button, IconButton, Typography, Box } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Button
          component={Link}
          href="/"
          color="inherit"
          startIcon={<HomeOutlinedIcon />}
        >
          Home
        </Button>


        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button
            component={Link}
            href="/create-new"
            color="inherit"
          >
            Create New Route
          </Button>
          <Button
            component={Link}
            href="/my-trips"
            color="inherit"
          >
            My Trips
          </Button>

          <IconButton
            component={Link}
            href="/account"
            color="inherit"
            aria-label="Account"
          >
            <AccountCircleOutlinedIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}