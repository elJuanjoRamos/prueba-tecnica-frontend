import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";

import { deleteTicket } from "../../api/ticketApi";
import type { Ticket } from "../../types/types";

interface Props {
  tickets: Ticket[];
  onDeleted: () => void;
}

function TicketsTable({ tickets, onDeleted }: Props) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedTicket, setSelectedTicket] =
    useState<Ticket | null>(null);

  const [deleting, setDeleting] = useState(false);

  const visibleTickets = tickets.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (
    _event: unknown,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const handleOpenDeleteDialog = (ticket: Ticket) => {
    setSelectedTicket(ticket);
  };

  const handleCloseDeleteDialog = () => {
    if (deleting) return;
    setSelectedTicket(null);
  };

  const handleDelete = async () => {
    if (!selectedTicket) return;

    try {
      setDeleting(true);

      await deleteTicket(selectedTicket.id);

      setSelectedTicket(null);

      onDeleted();
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                fontWeight: 700,
                py: 1.2,
              }}
            >
              Code
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 700,
                py: 1.2,
              }}
            >
              Date
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 700,
                py: 1.2,
              }}
            >
              Supplier
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 700,
                py: 1.2,
              }}
            >
              Land
            </TableCell>

            <TableCell
              align="right"
              sx={{
                fontWeight: 700,
                py: 1.2,
              }}
            >
              Total
            </TableCell>

            <TableCell
              align="center"
              sx={{
                fontWeight: 700,
                py: 1.2,
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {visibleTickets.map((ticket) => (
            <TableRow
              hover
              key={ticket.id}
              sx={{
                "&:last-child td": {
                  borderBottom: 0,
                },
              }}
            >
              <TableCell sx={{ py: 1.2 }}>
                <Chip
                  label={ticket.code}
                  size="small"
                  variant="outlined"
                  sx={{
                    height: 24,
                    fontSize: 12,
                  }}
                />
              </TableCell>

              <TableCell sx={{ py: 1.2 }}>
                {ticket.date}
              </TableCell>

              <TableCell sx={{ py: 1.2 }}>
                {ticket.supplier?.name ?? "N/A"}
              </TableCell>

              <TableCell sx={{ py: 1.2 }}>
                {ticket.land?.name ?? "N/A"}
              </TableCell>

              <TableCell
                align="right"
                sx={{ py: 1.2 }}
              >
                <strong>
                  ${Number(ticket.total).toFixed(2)}
                </strong>
              </TableCell>

              <TableCell
                align="center"
                sx={{ py: 1.2 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  <Button
                    component={Link}
                    to={`/tickets/${ticket.id}`}
                    variant="contained"
                    size="small"
                    startIcon={<VisibilityIcon />}
                    sx={{
                      minWidth: 0,
                      px: 1.5,
                      py: 0.5,
                      textTransform: "none",
                      borderRadius: 2,
                    }}
                  >
                    Ver
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<DeleteIcon />}
                    onClick={() =>
                      handleOpenDeleteDialog(ticket)
                    }
                    sx={{
                      minWidth: 0,
                      px: 1.5,
                      py: 0.5,
                      textTransform: "none",
                      borderRadius: 2,
                    }}
                  >
                    Eliminar
                  </Button>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

        <TableFooter>
          <TableRow>
            <TablePagination
              count={tickets.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={handleChangePage}
              onRowsPerPageChange={
                handleChangeRowsPerPage
              }
              rowsPerPageOptions={[5, 10, 25, 50]}
            />
          </TableRow>
        </TableFooter>
      </Table>

      <Dialog
        open={Boolean(selectedTicket)}
        onClose={handleCloseDeleteDialog}
      >
        <DialogTitle>
          Eliminar
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Esta seguro que quiere eliminar el 
            ticket{" "}
            <strong>
              {selectedTicket?.code}
            </strong>
            ?.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleCloseDeleteDialog}
            disabled={deleting}
          >
            Cancel
          </Button>

          <Button
            onClick={handleDelete}
            color="error"
            variant="contained"
            disabled={deleting}
          >
            {deleting ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TicketsTable;