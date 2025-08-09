import React from 'react'
import './Button.css'

const Button = ({ 
  variant = 'primary', 
  size = 'medium', 
  children, 
  onClick,
  disabled = false,
  ...props 
}) => {
  const className = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    disabled ? 'btn--disabled' : ''
  ].filter(Boolean).join(' ')

  return (
    <button 
      className={className} 
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
