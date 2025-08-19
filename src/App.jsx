import { useMemo, useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import TicketCounter from './components/TicketCounter'
import TicketForm from './components/TicketForm'
import TicketList from './components/TicketList'

function App() {
  const [tickets, setTickets] = useState([
    { id: '1', title: 'Login issue', description: 'Cannot log in on mobile', priority: 'High', status: 'open', createdAt: Date.now() - 50000 },
    { id: '2', title: 'Feature request', description: 'Add dark mode', priority: 'Low', status: 'open', createdAt: Date.now() - 40000 },
    { id: '3', title: 'Bug: 500 error', description: 'Getting 500 on submit', priority: 'Medium', status: 'closed', createdAt: Date.now() - 30000 },
  ])
  const [query, setQuery] = useState('')

  function handleAdd(ticket) {
    setTickets((prev) => [ticket, ...prev])
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return tickets
    return tickets.filter((t) =>
      t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    )
  }, [tickets, query])

  return (
    <div className="container">
      <h1>Mini Ticketing App</h1>
      <TicketCounter tickets={tickets} />
      <SearchBar query={query} onChange={setQuery} />
      <TicketForm onAdd={handleAdd} />
      <TicketList tickets={filtered} />
    </div>
  )
}

export default App
