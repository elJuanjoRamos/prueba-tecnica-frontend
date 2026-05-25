import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    MenuItem,
    TextField,
    Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";

import type { Supplier, Land, Ticket } from "../types/types";

import { getTicketById, updateTicket } from "../api/ticketApi";
import { getSuppliers } from "../api/suppliersApi";
import { getLands } from "../api/landApi";


function TicketEditPage() {
    const { id } = useParams();

    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [code, setCode] = useState("");
    const [date, setDate] = useState("");
    const [supplierId, setSupplierId] = useState("");
    const [landId, setLandId] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    //SUPPLIERS Y LANDS
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [lands, setLands] = useState<Land[]>([]);

    const loadSuppliers = async () => {
        try {
            const suppliers = await getSuppliers()
            setSuppliers(suppliers)
        } catch (error: any) {
             setError(error.response.data.message);
        } finally {
            setLoading(false);
        }
    }

    const loadLands = async () => {
        try {
            const lands = await getLands()
            setLands(lands)
        } catch (error: any) {
             setError(error.response.data.message);
        } finally {
            setLoading(false);
        }

    }
    const setInfo = (ticket: Ticket, msg: string) => {
        setSuccess(msg)
        setTicket(ticket)
        setCode(ticket.code);
        setDate(ticket.date);
        setSupplierId(String(ticket.supplier?.id));
        setLandId(String(ticket.land?.id));
    }

    const load = async () => {
        try {
            if (!id) return;
            const ticket = await getTicketById(id);
            console.log(ticket)
            setInfo(ticket, "")

        } catch (error: any) {
            setError(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        setLoading(true);
        setError("");
        loadLands()
        loadSuppliers()
        load()

    }, [id]);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!id) return;

        try {
            setSaving(true);
            setError("");

            const data = await updateTicket(id, {
                code,
                date,
                supplierId: Number(supplierId),
                landId: Number(landId),
            });

            setInfo(data.data, data.message)
            //navigate(`/tickets/${id}`);

        } catch (error: any) {
            setError(error.response.data.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: 350,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Button
                component={Link}
                to={id ? `/tickets/${id}` : "/"}
                startIcon={<ArrowBackIcon />}
                sx={{ mb: 3 }}
            >
                Regresar al ticket
            </Button>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 4,
                }}
            >
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        Editar Ticket
                    </Typography>

                    
                </Box>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "2fr 1fr",
                    },
                    gap: 3,
                }}
            >
                <Card>
                    <CardContent sx={{ p: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                            Informacion
                        </Typography>

                        {error && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {error}
                            </Alert>
                        )}
                        {success && (
                            <Alert severity="success" sx={{ mb: 3 }}>
                                {success}
                            </Alert>
                        )}

                        <Box
                            component="form"
                            id="ticket-edit-form"
                            onSubmit={handleSubmit}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    md: "repeat(2, 1fr)",
                                },
                                gap: 3,
                            }}
                        >
                            <TextField
                                label="Code"
                                value={code}
                                onChange={(event) => setCode(event.target.value)}
                                required
                                fullWidth
                            />

                            <TextField
                                label="Date"
                                type="date"
                                value={date}
                                onChange={(event) => setDate(event.target.value)}
                                required
                                fullWidth
                                slotProps={{
                                    inputLabel: {
                                        shrink: true,
                                    },
                                }}
                            />

                            <TextField
                                select
                                label="Supplier"
                                value={supplierId}
                                onChange={(event) => setSupplierId(event.target.value)}
                                required
                                fullWidth
                            >
                                {suppliers.map((supplier) => (
                                    <MenuItem key={supplier.id} value={supplier.id}>
                                        {supplier.code} - {supplier.name}
                                    </MenuItem>
                                ))}
                            </TextField>

                            <TextField
                                select
                                label="Land"
                                value={landId}
                                onChange={(event) => setLandId(event.target.value)}
                                required
                                fullWidth
                            >
                                {lands.map((land) => (
                                    <MenuItem key={land.id} value={land.id}>
                                        {land.code} - {land.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Box>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent sx={{ p: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                            Summary
                        </Typography>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Ticket ID
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {ticket?.id || "N/A"}
                            </Typography>
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Created At
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {new Date(ticket?.createdAt || "2000-01-01").toLocaleString()}
                            </Typography>
                        </Box>

                        <Box sx={{ mb: 3 }}>
                            <Typography variant="body2" color="text.secondary">
                                Last update
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {new Date(ticket?.updatedAt || "2000-01-01").toLocaleString()}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1.5,
                            }}
                        >
                            <Button
                                type="submit"
                                form="ticket-edit-form"
                                variant="contained"
                                startIcon={<SaveIcon />}
                                disabled={saving}
                                fullWidth
                            >
                                {saving ? "Guardando..." : "Guardar"}
                            </Button>

                            <Button
                                component={Link}
                                to={id ? `/tickets/${id}` : "/"}
                                variant="outlined"
                                disabled={saving}
                                fullWidth
                            >
                                Cancelar
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}

export default TicketEditPage;