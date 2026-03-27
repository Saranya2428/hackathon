import { useState } from "react";

export function useTicketState(initialTickets) {
  const [tickets, setTickets] = useState(initialTickets);

  // ➕ Add Ticket
  const addTicket = (ticket) => {
    setTickets(prev => [...prev, { ...ticket, id: Date.now() }]);
  };

  // ❌ Delete Ticket
  const deleteTicket = (id) => {
    setTickets(prev => prev.filter(t => t.id !== id));
  };

  // 🔄 Toggle Status
  const toggleStatus = (id) => {
    setTickets(prev =>
      prev.map(t =>
        t.id === id
          ? {
              ...t,
              status: t.status === "open" ? "closed" : "open"
            }
          : t
      )
    );
  };

  return {
    tickets,
    addTicket,
    deleteTicket,
    toggleStatus
  };
}