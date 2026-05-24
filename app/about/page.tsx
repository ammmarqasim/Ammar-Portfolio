import styles from './about.module.css'
import Image from 'next/image'



const academics = [
  {
    sem: 'SSC (Saraswati Vidya Peeth Higher Secondary School, Kanpur UP)',
    percent: '74%',
  },
  {
    sem: 'HSC (PCM) Amar Public School Kanpur UP',
    percent: '63%',
  },
  {
    sem: 'B.E. in Computer Engineering (MMANTC, SPPU)',
    percent: '8.6 SGPA',
  },
]

const skills = [
  { cat: 'Frontend', items: ['HTML5','CSS3','Javascript(ES6)','Bootstrap','React', 'Next.js', 'TypeScript' ] },
  { cat: 'Backend', items: ['Node.js', 'Express',] },
  { cat: 'Database', items: ['MongoDB','PHP','SQL' ] },
  { cat: 'Tools', items: ['Power BI', 'Git','Githup','Postman', 'VS Code ', 'Vercel','Hostinger','Rest API','Figma','Canva'],   },
  { cat: 'Language ', items: ['C++', 'Python',],   },
   { cat: 'Operating System ', items: ['Window', 'Linux',],   },


  
]

const experience = [
  { 
   
    role: 'Front-End Web Development Intern', 
    company: ' ZA Charity Feed Foundation Mahim Mumbai', 
    desc: ' Worked for 9 months building UI components and learning real-world development Designed and implemented responsive user interfaces for organizational web platforms  Collaborated with backend developers to integrate REST APIs for dynamic data handling.Optimized website performance, reducing page load times by 20%.' 
  },

 
]

export default function About() {
  return (
    <div className={styles.page}>

      {/* ── Header ── */}
      <div className={styles.header}>
        <span className={styles.label}>— About Me</span>
        <h1 className={styles.title}>
          The Story <em>Behind</em><br />The Code
        </h1>
        <p className={styles.subtitle}>
          Developer · Designer · Problem Solver
        </p>
      </div>
      <br></br>
      {/* Academic */}
<div className={styles.section}>
  <h2 className={styles.sectionTitle}>
    <span className={styles.sectionLine} />
    Academic
  </h2>

  <div className={styles.skillsGrid}>
    {academics.map((edu, i) => (
      <div key={i} className={styles.skillGroup}>
        
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span className={styles.skillCat}>{edu.sem}</span>
          <span className={styles.percentBadge}>{edu.percent}</span>
        </div>

      </div>
    ))}
  </div>
</div>
<br></br>
<br></br>

<div className={styles.divider} />

      {/* ── Main Grid ── */}
      <div className={styles.grid}>

        {/* Left: Bio */}
        <div className={styles.left}>
           <div className={styles.photoBox}>
       <Image
    src="/img10.png"
    alt="Aakib"
    fill
    className={styles.profileImg}
  />
  <div className={styles.photoBadge}>📍 Kanpur, UP</div>
  <div className={styles.photoAccent} />
</div>

          <div className={styles.bioCard}>
            <p className={styles.bioText}>
              Hey! I&apos;m <strong>Ammar</strong>, a passionate full-stack
              developer from  Kanpur UP.
            </p>
            <p className={styles.bioText}>
              I love turning complex problems into elegant, simple solutions
              through clean code and thoughtful design.
            </p>
            <p className={styles.bioText}>
              Always learning, always building. 
            </p>
          </div>

          {/* Stats row */}
          <div className={styles.statsRow}>
            {[
              { num: '8+', label: 'Projects' },
              { num: '1.5+',  label: 'Years' },
              { num: '5+', label: 'Clients' },
            ].map((s) => (
              <div key={s.label} className={styles.statBox}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
             <a href="/projects" className={styles.btn}>
  View My Projects →
</a>
        </div>
  

        {/* Right: Skills + Experience */}
        <div className={styles.right}>

          {/* Skills */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionLine} />
              Skills & Tech
            </h2>

            <div className={styles.skillsGrid}>
              {skills.map((group) => (
                <div key={group.cat} className={styles.skillGroup}>
                  <span className={styles.skillCat}>{group.cat}</span>
                  <div className={styles.skillTags}>
                    {group.items.map((s) => (
                      <span key={s} className={styles.tag}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.divider} />

          {/* Experience */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionLine} />
              Experience
            </h2>

            <div className={styles.timeline}>
              {experience.map((exp, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                
                  <div className={styles.timelineBody}>
                    <h3 className={styles.expRole}>{exp.role}</h3>
                    <span className={styles.expCompany}>{exp.company}</span>
                    <p className={styles.expDesc}>{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <br></br>
            <div>
              <h3>Certifications</h3>
              <h5>• Internshala Certification in Web Development with AI (2025)</h5>
              <h5>• Best Award in Final year Project </h5>
            </div>
            <div>
              <h3>Leadership & Volunteering</h3>
              <h5>• Student Representative, Anti-ragging Committee<br></br>
                  • Volunteer Leader, Sports Events & NAAC Visi</h5>
            </div>
           
          </div>

        </div>
      </div>
    </div>
  )
}