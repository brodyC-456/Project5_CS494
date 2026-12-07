'use client'

import { useState, useEffect } from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import Navbar from "@/components/navbar";
import { createClient } from "@/lib/supabase/client";
import { Route } from "@/types/RouteType";
import Trips from "@/components/trips";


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

    async function deleteRoute(id: string) {
        const supabase = createClient();

        await supabase
            .from("routes")
            .delete()
            .eq("id", id);


        setRoutes((prevRoutes) =>
            prevRoutes.filter((route) => route.id !== id)
        );
    }

    return (
        <main>
            <Navbar />
            <Trips routes={routes} deleteRoute={deleteRoute} />

        </main>
    );
}