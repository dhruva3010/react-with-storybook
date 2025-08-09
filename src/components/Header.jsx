import React from 'react'
import './Header.css'

const Header = ({ 
  title, 
  subtitle, 
  level = 1,
  centered = true,
  ...props 
}) => {
  const HeaderTag = `h${level}`
  const className = [
    'header',
    centered ? 'header--centered' : ''
  ].filter(Boolean).join(' ')

  return (
    <header className={className} {...props}>
      <HeaderTag className="header__title">{title}</HeaderTag>
      {subtitle && <p className="header__subtitle">{subtitle}</p>}
    </header>
  )
}

export default Header
