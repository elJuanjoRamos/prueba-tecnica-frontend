import { useEffect, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Typography,
    TextField,
    Divider
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";


import { getTickets } from "../api/ticketApi";
import TicketsTable from "../components/tickets/TicketsTable";
import type { Ticket } from "../types/types";

function TicketsPage() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const loadTickets = async () => {
        try {
            setLoading(true);
            setError("");
            const data = await getTickets();
            setTickets(data);
        } catch (error: any) {
            setError(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTickets();
    }, []);

    const filteredTickets = tickets.filter((ticket) => {
        const value = search.toLowerCase();

        return (
            ticket.code?.toLowerCase().includes(value) ||
            ticket.supplier?.name?.toLowerCase().includes(value) ||
            ticket.land?.name?.toLowerCase().includes(value)
        );
    });

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 4,
                }}
            >
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        Tickets
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={loadTickets}
                >
                    Refresh
                </Button>
            </Box>
            
            <Card>
                {!loading && !error && tickets.length > 0 && (
                <Box sx={{ p: 2, pb: 0 }}>
                    <TextField
                    label="Search"
                    placeholder="Buscar por code, supplier o land"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    size="small"
                    fullWidth
                    />
                </Box>
                )}
                <Divider sx={{ my: 3 }} />

                <CardContent sx={{ p: 0 }}>
                    {loading && (
                        <Box
                            sx={{
                                height: 350,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    )}

                    {!loading && error && (
                        <Box sx={{ p: 3 }}>
                            <Alert severity="error">{error}</Alert>
                        </Box>
                    )}

                    {!loading && !error && tickets.length === 0 && (
                        <Box sx={{ p: 4, textAlign: "center" }}>
                            <Typography variant="h6">Sin informacion</Typography>
                            <Typography color="text.secondary">
                                Importe un archivo Excel para visualizar informacion.
                            </Typography>
                        </Box>
                    )}

                    {!loading && !error && tickets.length > 0 && (
                        <TicketsTable tickets={filteredTickets} onDeleted={loadTickets} />
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}

export default TicketsPage;