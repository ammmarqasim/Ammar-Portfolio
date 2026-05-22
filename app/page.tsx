import Link from 'next/link'
import styles from './home.module.css'
import Image from 'next/image'
export default function Home() {
  return (
    <main className={styles.page}>

      {/* Background */}
      <div className={styles.gridBg}></div>
      <div className={styles.glow}></div>

      {/* HERO SECTION */}
      <div className={styles.heroWrapper}>

        {/* LEFT CONTENT */}
        <div className={styles.content}>

          <p className={styles.badge}>
            ⬡ Available for  work
          </p>

          <h1 className={styles.title}>
            <span className={styles.subtitle}>Hello, I'm</span>

            <span className={styles.name}>
              Ammar <span className={styles.highlight}>Qasim</span>
            </span>

            <span className={styles.role}>
              MERN-Stack <span>Developer & Aspiring Software Developer  (Research in AL-ML)</span>
            </span>
          </h1>

           <p className={styles.desc}>
  I develop modern, scalable, and user-friendly web applications with a strong focus on clean code and efficient design.
  Passionate about building high-performance solutions that deliver seamless user experiences.

  <br /><br />

  I have experience working with technologies like React, Next.js, Node.js,Express.js, and MongoDB,
  and I enjoy solving real-world problems through practical and efficient solutions.

  </p>


          <div className={styles.techRow}>
            {['React', 'Next.js', 'Javascript', 'Node.js', 'MongoDB','Express.js'].map((tech) => (
              <span key={tech} className={styles.tag}>{tech}</span>
            ))}
          </div>
          <br></br>
        
          

          <div className={styles.btnRow}>
            <Link href="/projects" className={styles.btnPrimary}>
              View My Work →
            </Link>

            <Link href="/contact" className={styles.btnOutline}>
              Get In Touch
            </Link>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className={styles.imageBox}>
          <img src="/img10.png" alt="Ammar" className={styles.profileImg}/>
        </div>

      </div>

      {/* ================= ABOUT ================= */}
        <section className={styles.section}>
  <h2 className={styles.sectionTitle}>About Me</h2>

  <p className={styles.sectionText}>
    I'm a passionate Full-Stack Developer from Kanpur(UP), India, specializing in building
    scalable and high-performance web applications using React, Next.js, Node.js, and MongoDB.
  </p>

  <p className={styles.sectionSubText}>
    Built 3+ real-world projects including Z-Desk, E-Commerace-Website , PG Life Web Application,Web APP With API Integration. <br/>
    💼 Worked on freelance projects and client-based applications. <br/>
  
  </p>

  <Link href="/about" className={styles.btnOutline}>
    Read More →
  </Link>
</section>

      {/* ================= PROJECTS ================= */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Projects</h2>

        <div className={styles.projectGrid}>
          {[
            {
              title: "Web-Develoment ",
              desc: "React + Next.js + Node + MongoDB full stack projects"
            },
            {
              title: "AI-ML",
              desc: "NumPY, Pandas,Keras,Tensorflow,CNN,RNN,GRU,Transformer, Open CV"
            },
            {
              title: "Robotics",
              desc: "Simulation,Franka Emica,Ros2,Ark Framework,Computer Vision"
            },
           
            
          ].map((project) => (
            <div key={project.title} className={styles.card}>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
         <br></br>
        <Link href="/projects" className={styles.btnPrimary}>
          View All →
        </Link>
      </section>

      {/* ================= SERVICES ================= */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What I Do</h2>

        <div className={styles.services}>
          {[
            "Frontend Development",
            "Backend  Development(Make APIs with Express.js)",
            "Database Develoment(Mongodb or Mongodb Atlas,PHP,My SQL)",
            "Full Stack Web Apps",
          
          ].map((service) => (
            <div key={service} className={styles.serviceCard}>
              {service}
            </div>
          ))}
        </div>
      </section>

     

    </main>
  )
}