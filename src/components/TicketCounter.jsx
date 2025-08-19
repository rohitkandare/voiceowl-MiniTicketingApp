import React from 'react'

function TicketCounter({ tickets }) {
  const safeTickets = Array.isArray(tickets) ? tickets : []
  const openCount = safeTickets.filter((ticket) => (ticket?.status ?? 'open') !== 'closed').length
  return <div className="ticket-counter">You have {openCount} open tickets</div>
}

export default TicketCounter


