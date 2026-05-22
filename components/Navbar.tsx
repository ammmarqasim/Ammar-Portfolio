'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar() {
  const path = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
     { href: '/research', label: 'Research' },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setIsOpen(false) }, [path])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {isOpen && (
        <div className="nb__overlay" onClick={() => setIsOpen(false)} />
      )}

      <nav
        className={`nb${scrolled ? ' nb--scrolled' : ''}`}
      >
        <div className="nb__shimmer" />

        <div className="nb__inner">
          <Link href="/" className="nb__logo">
            Ammar Qasim<span className="nb__logo-dot">.</span>
          </Link>

          <ul className="nb__links">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nb__link${path === link.href ? ' active' : ''}`}
                >
                  {link.label}
                  <span className="nb__underline" />
                </Link>
              </li>
            ))}
          </ul>

          <button
            className={`nb__hamburger${isOpen ? ' open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span /><span /><span />
          </button>
        </div>

        <div className={`nb__drawer${isOpen ? ' open' : ''}`}>
          <ul className="nb__drawer-list">
            {links.map((link, i) => (
              <li key={link.href} className="nb__drawer-item">
                <Link
                  href={link.href}
                  className={`nb__drawer-link${path === link.href ? ' active' : ''}`}
                >
                  <span className="nb__drawer-num">0{i + 1}</span>
                  {link.label}
                  <span className="nb__drawer-arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  )
}