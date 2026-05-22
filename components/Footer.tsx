import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>

      {/* Glow Blobs */}
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      {/* Top Section */}
      <div className={styles.top}>

        {/* Brand */}
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            Ammar<span>.</span>
          </Link>
          <p className={styles.tagline}>
            Building digital experiences,<br />one line at a time.
          </p>
          <div className={styles.socials}>
            {[
               
              { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/ammar-qasim?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
           
              { label: 'Instagram', href: 'https://www.instagram.com/aakib_dev_082?igsh=eXFuczBsOWp5Mm80' },
                { 
        label: 'WhatsApp', 
        href: 'https://wa.me/916387378577?text=Hi%20Aakib%20I%20want%20to%20contact%20you'} 

            ].map((s) => (
              <a key={s.label} href={s.href} className={styles.socialLink}>
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.navGroup}>
          <span className={styles.navGroupTitle}>Navigation</span>
          <ul className={styles.navList}>
            {[
              { href: '/',         label: 'Home' },
              { href: '/about',    label: 'About' },
              { href: '/projects', label: 'Projects' },
              { href: '/contact',  label: 'Contact' },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.navGroup}>
          <span className={styles.navGroupTitle}>Contact</span>
          <ul className={styles.navList}>
            <li>
              <a href="mailto:aakib@email.com" className={styles.navLink}>
                ammarsayyed003@gmail.com
              </a>
            </li>
            <li>
              <span className={styles.navLink}>
                Kanpur, UP
              </span>
            </li>
            <li>
              <span className={styles.availableBadge}>
                <span className={styles.availableDot} />
                Available for work
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Bottom */}
      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © {currentYear} Ammar Qasim . All rights reserved.
        </p>
        <p className={styles.madeWith}>
          Made with <span className={styles.heart}>♥</span> in Kanpur UP
        </p>
      </div>

    </footer>
  )
}