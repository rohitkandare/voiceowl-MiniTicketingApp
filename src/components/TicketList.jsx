import React from 'react'
import TicketItem from './TicketItem'

function TicketList({ tickets }) {
  if (!tickets.length) {
    return <div className="empty">No tickets found</div>
  }
  return (
    <ul className="ticket-list">
      {tickets.map((t) => (
        <TicketItem key={t.id} ticket={t} />
      ))}
    </ul>
  )
}

export default TicketList


