import React, { useState } from 'react'

function TicketForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return
    const newTicket = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      description: description.trim(),
      priority,
      status: 'open',
      createdAt: Date.now(),
    }
    onAdd(newTicket)
    setTitle('')
    setDescription('')
    setPriority('Medium')
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <h2 className='ticket-form-title'>Add a new ticket</h2>
      <div className="field">
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="field">
        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="field">
        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
      <button type="submit">Save</button>
    </form>
  )
}

export default TicketForm


