'use client'

import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useState } from "react";
import Navbar from "@/components/navbar";
import { RouteResult } from "@/types/RouteResult";


export default function Home() {

    const [locations, setLocations] = useState<string[]>([]);
    const [text, setText] = useState<string>("");



    const handleSubmit = (event: any) => {
        event.preventDefault();

        setLocations([...locations, text]);
        setText('');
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

        const data: RouteResult = await response.json();
        console.log(data);

    }

    return (
        <main>
            <Navbar/>

            <Box sx={{ padding: 2 }}>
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
                        <Paper key={index} elevation={2} sx={{p: 2, borderRadius: 2, width: "25%"}}>
                            <Typography>
                                {index + 1}. {location}
                            </Typography>
                        </Paper>
                    ))}
                </Box>

                <Box sx={{ mt: 2 }}>
                    <Button
                        type="button"
                        variant="outlined"
                        onClick={calculateRoute}
                        disabled={locations.length < 2}
                    >
                        Calculate Route
                    </Button>
                </Box>
            </Box>
        </main>
    );
}