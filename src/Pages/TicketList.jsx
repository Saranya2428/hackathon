import TicketCard from "../components/Ticketcard";

export default function TicketList({ tickets, deleteTicket, toggleStatus, viewTicket}) {

  if (tickets.length === 0) {
    return <h3>No Tickets Yet</h3>;
  }

  return (
    <div>
      <h2>All Tickets</h2>

      {tickets.map(ticket => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onDelete={deleteTicket}
          onToggle={toggleStatus}
          onView={(id) => alert("Viewing Ticket " + id)}
        />
      ))}

    </div>
  );
}