import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import TicketList from "../Pages/TicketList";
import CreateTicket from "../Pages/CreateTicket";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Tickets</Link> |{" "}
        <Link to="/create">Create Ticket</Link>
      </nav>

      <Routes>
        <Route path="/" element={<TicketList />} />
        <Route path="/create" element={<CreateTicket />} />
      </Routes>
    </BrowserRouter>
  );
}