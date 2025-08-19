import React from 'react'

function TicketItem({ ticket }) {
  const shortDesc = ticket.description.length > 120
    ? ticket.description.slice(0, 117) + '...'
    : ticket.description
  return (
    <li className={`ticket-item priority-${ticket.priority.toLowerCase()}`}>
      <div className="ticket-header">
        <span className="ticket-title">{ticket.title}</span>
        <span className={`badge badge-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span>
      </div>
      <div className="ticket-desc">{shortDesc || 'No description'}</div>
    </li>
  )
}

export default TicketItem


