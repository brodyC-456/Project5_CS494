'use client'

import { useState, useEffect } from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import Navbar from "@/components/navbar";
import { createClient } from "@/lib/supabase/client";
import { Route } from "@/types/RouteType";
import { create } from "domain";



export default function Home() {

    const [routes, setRoutes] = useState<Route[]>([])

    useEffect(() => {
        const fetchRoutes = async () => {
            const supabase = createClient()

            const { data } = await supabase
                .from("routes")
                .select("*")
                .order("created_at", { ascending: false })

            setRoutes(data || []);
        }
        fetchRoutes();
    }, [])

    return (
        <main>
            <Navbar />

            {routes.length === 0 ? (
                <Typography>
                    You have no saved trips.
                </Typography>
            ) :
                (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        {routes.map((route: Route) => (
                            <Paper key={route.id} elevation={2} sx={{ p: 2 }}>
                                <Typography variant='h6'>
                                    {route.name}
                                </Typography>
                                <Typography>
                                    {route.origin} -{'>'} {route.destination}
                                </Typography>
                                <Typography color="text.secondary">
                                    {route.stops.length} stop(s)
                                </Typography>
                                <Typography color="text.secondary">
                                    Created: {new Date(route.created_at).toLocaleDateString()}
                                </Typography>
                                <Button
                                    variant="contained"
                                    onClick={() => window.location.href = `/create-new?id=${route.id}`}
                                >
                                    View Route
                                </Button>
                            </Paper>
                        ))}
                    </Box>
                )}

        </main>
    );
}