import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import TicketsPage from "./pages/TicketsPage";
import TicketDetailPage from "./pages/TicketDetailPage";
import ImportPage from "./pages/ImportPage";
import WeeklyPaymentsPage from "./pages/WeeklyPaymentsPage";
import TicketEditPage from "./pages/TicketEditPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<TicketsPage />} />

          <Route
            path="/tickets/:id"
            element={<TicketDetailPage />}
          />

          <Route
            path="/import"
            element={<ImportPage />}
          />

          <Route
            path="/weekly-payments"
            element={<WeeklyPaymentsPage />}
          />
          <Route path="/tickets/:id/edit" element={<TicketEditPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;