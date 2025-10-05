import React from 'react'

export default function Card({ title, description }) {
  return (
    <article className="card">
      <div className="card-icon">●</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
    </article>
  )
}
