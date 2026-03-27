export default function TicketCard({ ticket, onDelete, onToggle, onView }) {
  return (
    <div className="bg-gray-900 text-white p-5 rounded-xl shadow-md border border-gray-700 mb-4">

      {/* Title */}
      <h3 className="text-lg font-bold">{ticket.title}</h3>

      {/* Description */}
      <p className="text-gray-400 mt-1">{ticket.description}</p>

      {/* Status */}
      <p className="mt-2">
        Status:
        <span
          className={`ml-2 font-semibold ${
            ticket.status === "open"
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {ticket.status}
        </span>
      </p>

      {/* Buttons */}
      <div className="flex gap-3 mt-4">

        <button
          onClick={() => onToggle(ticket.id)}
          className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded"
        >
          Change Status
        </button>

        <button
          onClick={() => onDelete(ticket.id)}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
        >
          Delete
        </button>

        <button
          onClick={() => onView(ticket.id)}
          className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded"
        >
          View
        </button>

      </div>
    </div>
  );
}