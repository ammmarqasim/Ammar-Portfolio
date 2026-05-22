'use client'
import { useState } from 'react'
import styles from './contact.module.css'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  return (
    <div className={styles.page}>

      <p className={styles.label}>— Let's Talk</p>

      <h1 className={styles.title}>
        Start a <em>Project</em><br />Together
      </h1>

      <div className={styles.grid}>

        {/* Info */}
        <div>
          <p className={styles.infoText}>
            Have a project in mind? I'd love to hear about it.
          </p>

          {[
            { icon: '✉', label: 'Email', value: 'ammarsayyed003@gmail.com.com' },
            { icon: '', label: 'Contact No', value: '6387378577',},
             { icon: '', label: 'Github Id', value: '  https://github.com/ammmarqasim',},
               { icon: '', label: 'Linkedln Id', value: ' https://www.linkedin.com/in/ammar-qasim?utm_source=share_via&utm_content=profile&utm_medium=member_android',},
            { icon: '📍', label: 'Location', value: 'Kanpur, UP',},
            { icon: '⬡', label: 'Status', value: 'Open to work' },
          ].map((item) => (
            <div key={item.label} className={styles.infoItem}>
              <span>{item.icon}</span>
              <div>
                <span className={styles.infoLabel}>{item.label}</span>
                <span className={styles.infoValue}>{item.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className={styles.card}>
          {sent ? (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Message Sent!</h3>
              <p className={styles.successText}>I'll get back to you soon.</p>

              <button onClick={() => setSent(false)} className={styles.button}>
                Send Another
              </button>
            </div>
          ) : (
            <div className={styles.form}>
              <div className={styles.row}>
                <div>
                  <label className={styles.labelText}>Name</label>
                  <input
                    className={styles.input}
                    placeholder="Your Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className={styles.labelText}>Email</label>
                  <input
                    type="email"
                    className={styles.input}
                    placeholder="your@email.com"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={styles.labelText}>Message</label>
                <textarea
                  className={styles.input}
                  style={{ minHeight: 120 }}
                  placeholder="Tell me about your project..."
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button
                onClick={() => setSent(true)}
                className={styles.button}
              >
                Send Message →
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}