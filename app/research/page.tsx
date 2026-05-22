import styles from './research.module.css'

const researchTopics = [
  { cat: 'Deep Learning', items: ['CNN', 'Multi-Model Comparison', 'WiFi CSI', 'Fall Detection'] },
  { cat: 'Robotics', items: ['ROS 2', 'ARK Framework', 'Robot Operating System', 'Autonomous Systems'] },
  { cat: 'Operating Systems', items: ['Linux Ubuntu', 'Windows', 'OS Internals', 'Shell Scripting'] },
  { cat: 'Web Technologies', items: ['Next.js', 'React', 'Node.js', 'REST API'] },
]

const papers = [
  {
    title: 'Fall Detection using WiFi CSI Based on Deep Learning',
    journal: 'MMANTC Research — SPPU',
    year: '2025',
    desc: 'Researched a contactless fall detection system using WiFi Channel State Information (CSI) signals processed through deep learning models. Enables non-invasive monitoring for elderly care.',
    status: 'Ongoing',
  },
  {
    title: 'Fall Detection — Multi Model Comparison of CNN',
    journal: 'MMANTC Research — SPPU',
    year: '2025',
    desc: 'Comparative analysis of multiple Convolutional Neural Network architectures for human fall detection. Evaluated accuracy, latency, and efficiency across different CNN models.',
    status: 'Ongoing',
  },
]

const projects = [
  {
    title: 'WiFi CSI Fall Detection System',
    tech: ['Python', 'Deep Learning', 'WiFi CSI', 'CNN'],
    desc: 'Built a real-time fall detection pipeline using WiFi signal fluctuations (CSI data) as input to a trained deep learning model — no camera or wearable required.',
    status: 'In Progress',
  },
  {
    title: 'Robotic System with ROS 2 & ARK Framework',
    tech: ['ROS 2', 'ARK Framework', 'Linux', 'Python'],
    desc: 'Explored robotic middleware using ROS 2 and ARK Framework for autonomous robot control, sensor integration, and real-time communication between robotic nodes.',
    status: 'In Progress',
  },
  {
    title: 'ZA Charity Feed Foundation Portal',
    tech: ['React', 'Node.js', 'MongoDB'],
    desc: 'Designed and developed the full web portal for a Mumbai-based NGO. Included donation tracking, volunteer management, and REST API integration.',
    status: 'Completed',
  },
]

const achievements = [
  { icon: '🤖', title: 'Robotics Research', body: 'Researched ROS 2 and ARK Framework for autonomous robotic systems at MMANTC.' },
  { icon: '📡', title: 'WiFi CSI Research', body: 'Working on contactless fall detection using WiFi CSI signals and deep learning at MMANTC, SPPU.' },
  { icon: '🐧', title: 'Linux & OS Knowledge', body: 'Hands-on experience with Linux Ubuntu and Windows OS internals, shell scripting, and system-level programming.' },
  { icon: '⭐', title: 'SGPA 8.6', body: 'Maintaining a strong academic record of 8.6 SGPA in B.E. Computer Engineering at MMANTC, SPPU.' },
]

export default function Research() {
  return (
    <div className={styles.page}>

      {/* Header */}
      <div className={styles.header}>
        <span className={styles.label}>— Research & Work</span>
        <h1 className={styles.title}>
          What I <em>Explore</em><br />& Build
        </h1>
        <p className={styles.subtitle}>
          Papers · Projects · Topics · Achievements
        </p>
      </div>

      <br />

      {/* Topics of Interest */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionLine} />
          Topics of Interest
        </h2>
        <div className={styles.skillsGrid}>
          {researchTopics.map((group) => (
            <div key={group.cat} className={styles.skillGroup}>
              <span className={styles.skillCat}>{group.cat}</span>
              <div className={styles.skillTags}>
                {group.items.map((item) => (
                  <span key={item} className={styles.tag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.divider} />
      <br></br>

      {/* Research Papers */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionLine} />
          Research Papers
        </h2>
        <div className={styles.timeline}>
          {papers.map((paper, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <span className={styles.timelineYear}>{paper.year}</span>
              <div className={styles.timelineBody}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h3 className={styles.expRole}>{paper.title}</h3>
                  <span className={paper.status === 'Published' ? styles.badgeGreen : styles.badgeAmber}>
                    {paper.status}
                  </span>
                </div>
                <span className={styles.expCompany}>{paper.journal}</span>
                <p className={styles.expDesc}>{paper.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <br></br>
      <div className={styles.divider} />
      <br></br>
      {/* Projects */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionLine} />
          Projects
        </h2>
        <div className={styles.projectsGrid}>
          {projects.map((proj, i) => (
            <div key={i} className={styles.projectCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 className={styles.projectTitle}>{proj.title}</h3>
                <span className={proj.status === 'Completed' ? styles.badgeGreen : styles.badgeAmber}>
                  {proj.status}
                </span>
              </div>
              <p className={styles.projectDesc}>{proj.desc}</p>
              <div className={styles.skillTags} style={{ marginTop: '10px' }}>
                {proj.tech.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
             <br></br>
      <div className={styles.divider} />
        <br></br>
      {/* Achievements */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionLine} />
          Achievements
        </h2>
        <div className={styles.achievementsGrid}>
          {achievements.map((ach, i) => (
            <div key={i} className={styles.achieveCard}>
              <span className={styles.achieveIcon}>{ach.icon}</span>
              <h3 className={styles.achieveTitle}>{ach.title}</h3>
              <p className={styles.achieveBody}>{ach.body}</p>
            </div>
          ))}
        </div>
      </div>

      <br />
      <a href="/about" className={styles.btn}>← Back to About</a>
      <br /><br />

    </div>
  )
}