import { useProfileContext } from "@/context/profileContext"
import { Box, Button, Typography, Paper } from "@mui/material";

export default function AccountInfo(){
    const { user, signOut } = useProfileContext()
    return (
        <Box sx={{ p: 3 }}>
                <Paper elevation={2} sx={{ p: 3, maxWidth: 400 }}>
                    <Typography variant="h4" sx={{ mb: 3 }}>
                        Account
                    </Typography>

                    <Typography variant = "h6" sx={{mb: 3}}>
                        Email: {user?.email}
                    </Typography>   

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <Button
                            variant="outlined"
                            href="/my-trips"
                        >
                            My Trips
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={signOut}
                        >
                            Sign Out
                        </Button>
                    </Box>
                </Paper>
            </Box>
    )

}