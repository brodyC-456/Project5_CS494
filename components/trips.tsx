
import { Typography, Paper, Box, Button } from "@mui/material";
import { Route } from "@/types/RouteType";

export default function Trips(props: { routes: Route[], deleteRoute: (id: string) => void }) {

    return (
        props.routes.length === 0 ? (
            <Typography>
                You have no saved trips.
            </Typography>
        ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {props.routes.map((route) => (
                    <Paper key={route.id} elevation={2} sx={{ p: 2 }}>
                        <Typography variant="h6">
                            {route.name}
                        </Typography>

                        <Typography>
                            {route.origin} -&gt; {route.destination}
                        </Typography>

                        <Typography color="text.secondary">
                            {route.stops.length} stop(s)
                        </Typography>

                        <Typography color="text.secondary">
                            Created: {new Date(route.created_at).toLocaleDateString()}
                        </Typography>

                        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                            <Button
                                variant="contained"
                                onClick={() => window.location.href = `/create-new?id=${route.id}`}
                            >
                                View Route
                            </Button>

                            <Button
                                variant="outlined"
                                color="error"
                                onClick={() => props.deleteRoute(route.id)}
                            >
                                Delete
                            </Button>
                        </Box>
                    </Paper>
                ))}
            </Box>
        )
    );
}
