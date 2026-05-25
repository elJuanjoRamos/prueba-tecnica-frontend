import { useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Typography,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

import { importTickets } from "../api/ticketApi";

function ImportPage() {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];

        setSuccess("");
        setError("");

        if (!selectedFile) return;

        setFile(selectedFile);
    };

    const handleImport = async () => {
        if (!file) {
            setError("Seleccione un archivo Excel.");
            return;
        }

        try {
            setLoading(true);
            setSuccess("");
            setError("");

            await importTickets(file);

            setSuccess("Archivo importado correctamente.");
            setFile(null);
        } catch (error: any) {
            setError(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 1 }}>
                Importar Excel
            </Typography>

            
            <Card>
                <CardContent>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 3,
                            maxWidth: 500,
                        }}
                    >
                        {success && <Alert severity="success">{success}</Alert>}
                        {error && <Alert severity="error">{error}</Alert>}

                        <Button
                            component="label"
                            variant="outlined"
                            startIcon={<UploadFileIcon />}
                        >
                            Seleccione un archivo Excel
                            <input
                                type="file"
                                hidden
                                accept=".xlsx,.xls"
                                onChange={handleFileChange}
                            />
                        </Button>

                        {file && (
                            <Typography variant="body2">
                                Archivo seleccionado: <strong>{file.name}</strong>
                            </Typography>
                        )}

                        <Button
                            variant="contained"
                            onClick={handleImport}
                            disabled={loading}
                        >
                            {loading ? <CircularProgress size={24} /> : "Guardar Tickets"}
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}

export default ImportPage;