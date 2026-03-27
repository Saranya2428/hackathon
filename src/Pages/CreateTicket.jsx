import TicketForm from "../components/TicketForm";

export default function CreateTicket({ addTicket }) {
  return (
    <div>
      <h2>Create Ticket</h2>
      <TicketForm onSubmit={addTicket} />
    </div>
  );
}