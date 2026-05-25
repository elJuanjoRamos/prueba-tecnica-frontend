import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
//ICONOS
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
//COMPONENES
import TicketItemDialog from "../components/tickets/TicketItemDialog";


//API
import { getTicketById } from "../api/ticketApi";
import { createTicketItem, updateTicketItem, deleteTicketItem } from "../api/ticket-itemApi";
//MODELOS
import type { Ticket, Product, TicketItem } from "../types/types";
import { getProducts } from "../api/productsApi";

function TicketDetailPage() {
    const { id } = useParams();
    //ESTADOS
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedItem, setSelectedItem] = useState<TicketItem | null>(null);
    const [itemDialogOpen, setItemDialogOpen] = useState(false);


    const loadProducts = async () => {
        try {

            setLoading(true);
            setError("");

            const products = await getProducts()
            setProducts(products)

        } catch (error: any) {
            setError(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };


    const load = async () => {
        try {
            if (!id) return;

            setLoading(true);
            setError("");

            const data = await getTicketById(id);
            setTicket(data);

        } catch (error: any) {
            setError(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load()
        loadProducts()
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ minHeight: 350, display: "flex", justifyContent: "center", alignItems: "center" }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) return <Alert severity="error">{error}</Alert>;
    if (!ticket) return <Alert severity="warning">Ticket not found.</Alert>;

    const handleOpenAddItem = () => {
        setSelectedItem(null);
        setItemDialogOpen(true);
    };

    const handleOpenEditItem = (item: TicketItem) => {
        setSelectedItem(item);
        setItemDialogOpen(true);
    };

    const handleSaveItem = async (data: {
        productId: number;
        totalQty: number;
        price: number;
    }) => {
        if (!ticket) return;

        if (selectedItem) {
            await updateTicketItem(selectedItem.id, data);
        } else {
            await createTicketItem(ticket.id, data);
        }

        await load();
    };

    const handleDeleteItem = async (itemId: number) => {
        const confirmed = confirm("Esta seguro que desea eliminar el producto?");

        if (!confirmed) return;

        await deleteTicketItem(itemId);
        await load();
    };

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Button
                    component={Link}
                    to="/"
                    startIcon={<ArrowBackIcon />}
                >
                    Regresar a listado de tickets
                </Button>

                <Button
                    component={Link}
                    to={`/tickets/${ticket.id}/edit`}
                    variant="contained"
                    startIcon={<EditIcon />}
                >
                    Editar
                </Button>
            </Box>

            <Paper sx={{ p: 4 }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        mb: 4,
                    }}
                >
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            Ticket #{ticket.code}
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: "right" }}>
                        <Typography variant="body2" color="text.secondary">
                            Total
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            ${Number(ticket.total).toFixed(2)}
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ mb: 4 }} />

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(3, 1fr)",
                        },
                        gap: 3,
                        mb: 4,
                    }}
                >
                    <Card variant="outlined">
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Date
                            </Typography>
                            <Typography variant="h6">{ticket.date}</Typography>
                        </CardContent>
                    </Card>

                    <Card variant="outlined">
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Supplier
                            </Typography>
                            <Typography variant="h6">{ticket.supplier?.name ?? "N/A"}</Typography>
                            <Typography variant="body2" color="text.secondary">
                                {ticket.supplier?.code ?? ""}
                            </Typography>
                        </CardContent>
                    </Card>

                    <Card variant="outlined">
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Land
                            </Typography>
                            <Typography variant="h6">{ticket.land?.name ?? "N/A"}</Typography>
                            <Typography variant="body2" color="text.secondary">
                                {ticket.land?.code ?? ""}
                            </Typography>
                        </CardContent>
                    </Card>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Products
                    </Typography>

                    <Button
                        variant="contained"
                        size="small"
                        startIcon={<AddIcon />}
                        onClick={handleOpenAddItem}
                    >
                        Agregar Producto
                    </Button>
                </Box>

                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Code</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="right">Quantity</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="right">Price</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="right">Subtotal</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {ticket.items?.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>{item.product?.name ?? "N/A"}</TableCell>
                                <TableCell>{item.product?.code ?? "N/A"}</TableCell>
                                <TableCell align="right">{item.totalQty}</TableCell>
                                <TableCell align="right">${Number(item.price).toFixed(2)}</TableCell>
                                <TableCell align="right">
                                    <strong>${Number(item.total).toFixed(2)}</strong>
                                </TableCell>
                                <TableCell align="center">
                                    <Button
                                        size="small"
                                        startIcon={<EditIcon />}
                                        onClick={() => handleOpenEditItem(item)}
                                    />
                                     
                                    <Button
                                        size="small"
                                        color="error"
                                        startIcon={<DeleteIcon />}
                                        onClick={() => handleDeleteItem(item.id)}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>


                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Box sx={{ minWidth: 280 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                            <Typography color="text.secondary">Items</Typography>
                            <Typography>{ticket.items?.length ?? 0}</Typography>
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography variant="h6">Grand Total</Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                ${Number(ticket.total).toFixed(2)}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Paper>
            <TicketItemDialog
                open={itemDialogOpen}
                products={products}
                item={selectedItem}
                onClose={() => setItemDialogOpen(false)}
                onSave={handleSaveItem}
            />
        </Box>
    );
}

export default TicketDetailPage;