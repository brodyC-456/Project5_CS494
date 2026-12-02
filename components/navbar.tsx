"use client";

import Link from "next/link";
import {AppBar, Toolbar, Button, IconButton, Typography } from "@mui/material";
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

        <Typography variant="h6">
          TripRoutr
        </Typography>

        <IconButton
          component={Link}
          href="/account"
          color="inherit"
          aria-label="Account"
        >
          <AccountCircleOutlinedIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}