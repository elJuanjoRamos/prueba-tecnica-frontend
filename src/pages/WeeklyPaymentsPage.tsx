// src/pages/WeeklyPaymentsPage.tsx

import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Collapse,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { getWeeklyPayments } from "../api/paymentsApi";
import type { WeeklyPaymentSummary } from "../types/types";

export default function WeeklyPaymentsPage() {
  const [year, setYear] = useState("");
  const [week, setWeek] = useState("");
  const [error, setError] = useState(null);
  const [data, setData] = useState<WeeklyPaymentSummary  |  null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedSupplierId, setExpandedSupplierId] = useState<number | null>(null);


  const handleSearch = async () => {
    setLoading(true);
    setError(null)
    
    try {
      const result = await getWeeklyPayments(year, week);
      setData(result);
    } catch (error: any) {
      setError(error.response.data.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleSupplier = (supplierId: number) => {
    setExpandedSupplierId((current) =>
      current === supplierId ? null : supplierId
    );
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Pagos
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Año"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <TextField
          label="Semana ISO"
          type="number"
          value={week}
          onChange={(e) => setWeek(e.target.value)}
        />

        <Button variant="contained" onClick={handleSearch}>
          Buscar
        </Button>
      </Stack>

      {loading ? (
        <CircularProgress />
      ) : (
        <>
          {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
              </Alert>
          )}

          <Typography variant="h6" sx={{ mb: 2 }}>
            Total: ${data?.total.toFixed(2)}
          </Typography>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Supplier</TableCell>
                  <TableCell align="right">Tickets</TableCell>
                  <TableCell align="right">Total</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {data?.suppliers.map((supplier) => (
                  <>
                    <TableRow
                      key={supplier.supplier.id}
                      hover
                      sx={{ cursor: "pointer" }}
                      onClick={() => toggleSupplier(supplier.supplier.id)}
                    >
                      <TableCell>{supplier.supplier.name}</TableCell>
                      <TableCell align="right">{supplier.tickets.length}</TableCell>
                      <TableCell align="right">
                        ${Number(supplier.total).toFixed(2)}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell colSpan={3} sx={{ p: 0 }}>
                        <Collapse
                          in={expandedSupplierId === supplier.supplier.id}
                          timeout="auto"
                          unmountOnExit
                        >
                          <Box sx={{ p: 2 }}>
                            <Typography variant="subtitle1" sx={{ mb: 1 }} >
                              Details
                            </Typography>

                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Code</TableCell>
                                  <TableCell>Date</TableCell>
                                  <TableCell align="right">Total</TableCell>
                                </TableRow>
                              </TableHead>

                              <TableBody>
                                {supplier.tickets.map((ticket) => (
                                  <TableRow key={ticket.id}>
                                    <TableCell>{ticket.code}</TableCell>
                                    <TableCell>{ticket.date}</TableCell>
                                    <TableCell align="right">
                                      ${Number(ticket.total).toFixed(2)}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </>
                ))}

                {data === null && (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No hay pagos para esta semana.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Box>
  );
}