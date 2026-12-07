'use client'

import { Box, Button, TextField, Typography, Paper } from "@mui/material"
import { useState, useEffect, Suspense } from "react"
import Navbar from "@/components/navbar"
import { RouteResult } from "@/types/RouteResult"
import RouteMap from "@/components/map"
import { createClient } from "@/lib/supabase/client"
import { useSearchParams } from "next/navigation"


function HomeContent() {

    const [locations, setLocations] = useState<string[]>([])
    const [text, setText] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [encodedPolyline, setEncodedPolyline] = useState<string>("")
    const [routeName, setRouteName] = useState<string>("")
    const [saveMessage, setSaveMessage] = useState<string>("")

    const searchParams = useSearchParams()
    const routeId = searchParams.get("id")


    useEffect(() => {
        if (!routeId) return

        const fetchRoute = async () => {
            const supabase = createClient()
            const { data } = await supabase
                .from("routes")
                .select("*")
                .eq("id", routeId)
                .single()

            setRouteName(data.name);
            setLocations([data.origin, ...data.stops, data.destination]);
            setEncodedPolyline(data.encoded_polyline);
        }
        
        fetchRoute()

    }, [routeId])

    const handleSubmit = (event: any) => {
        event.preventDefault();

        setLocations([...locations, text])
        setText('')
    };

    const calculateRoute = async () => {

        const response = await fetch("/api/routes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                origin: locations[0],
                destination: locations[locations.length - 1],
                stops: locations.slice(1, -1)
            })
        })


        const data: RouteResult = await response.json()
        if (!response.ok) {
            setError("Failed to Calculate Route.")
            return
        }

        const polyline = data.routes?.[0]?.polyline?.encodedPolyline
        if (!polyline) {
            setError("Google Maps couldn't find a route for those locations.");
            return;
        }

        setEncodedPolyline(polyline)
        setError("Successfully Created Route.")
    }

    async function saveRoute() {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser()

        const { error: saveError } = await supabase
            .from("routes")
            .insert({
                user_id: user?.id,
                name: routeName,
                origin: locations[0],
                destination: locations[locations.length - 1],
                stops: locations.slice(1, -1),
                encoded_polyline: encodedPolyline
            })

        if (saveError) {
            console.error("Supabase save error:", saveError)
            setSaveMessage("failed to save route!")
            return
        }

        setSaveMessage("Route saved successfully.")
        setRouteName("")

    }

    function deleteLocation(index: number) {
        setLocations(locations.filter((_, i) => i !== index))
    }


    return (
        <main>
            <Navbar />

            <Box sx={{ padding: 2, display: 'flex' }}>
                <Box sx={{ width: "30%" }}>
                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{ display: "flex", gap: 1, alignItems: "center" }}
                    >
                        <TextField
                            label="Enter Location!"
                            variant="outlined"
                            size="small"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            required
                        />
                        <Button type="submit" variant="contained">
                            Submit
                        </Button>
                    </Box>

                    <Typography variant="h6" sx={{ mt: 1 }}>
                        Input must be in the format "City, State"
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
                        {locations.map((location, index) => (
                            <Paper key={index} elevation={2} sx={{ p: 2, borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '90%' }}>
                                <Typography>
                                    {index + 1}. {location}
                                </Typography>
                                <Button type="button" variant="outlined" onClick={() => deleteLocation(index)}>
                                    Delete
                                </Button>
                            </Paper>

                        ))}
                    </Box>

                    <Box sx={{ mt: 2 }}>
                        <Button type="button" variant="outlined" onClick={calculateRoute} disabled={locations.length < 2}>
                            Calculate Route
                        </Button>
                    </Box>

                    <Box sx={{ mt: 2 }}>
                        <Typography>
                            {error}
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ flex: 1 }}>
                    {encodedPolyline && (
                        <>
                            <RouteMap encodedPolyline={encodedPolyline} />
                            <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                                <TextField
                                    label="Trip Name"
                                    size="small"
                                    value={routeName}
                                    onChange={(e) => setRouteName(e.target.value)}
                                />

                                <Button
                                    variant="contained"
                                    onClick={saveRoute}
                                    disabled={!routeName.trim()}
                                >
                                    Save Route
                                </Button>

                                <Typography sx={{ mt: 1 }}>
                                    {saveMessage}
                                </Typography>
                            </Box>
                        </>
                    )}

                </Box>


            </Box>
        </main>
    );
}

export default function Home() {
    return (
        <Suspense fallback={<Typography>Loading...</Typography>}>
            <HomeContent />
        </Suspense>
    );
}