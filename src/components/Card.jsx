import React from 'react'
import './Card.css'

const Card = ({ 
  title, 
  content, 
  footer,
  variant = 'default',
  children,
  ...props 
}) => {
  const className = [
    'card',
    `card--${variant}`
  ].join(' ')

  return (
    <div className={className} {...props}>
      {title && <div className="card__header">
        <h3 className="card__title">{title}</h3>
      </div>}
      
      <div className="card__body">
        {content && <p className="card__content">{content}</p>}
        {children}
      </div>
      
      {footer && <div className="card__footer">
        {footer}
      </div>}
    </div>
  )
}

export default Card
