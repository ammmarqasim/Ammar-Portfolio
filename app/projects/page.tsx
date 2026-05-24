'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './projects.module.css'

/* ================= TYPES ================= */
interface Project {
  title: string
  desc: string
  tech: string[]
  images: string[]
  category: 'ai-ml' | 'web-development' | 'robotics'
}

/* ================= DATA ================= */
const projects: Project[] = [
  {
    title: 'Fruits Import Export',
    desc: 'Fruits Import Export system.',
    tech: ['MERN STACK'],
    category: 'web-development',
    images: [
      '/projectimg/Fruits/img7.png',
      '/projectimg/Fruits/img1.png',
      '/projectimg/Fruits/img3.png',
      '/projectimg/Fruits/img2.png',
      '/projectimg/Fruits/img4.png',
      '/projectimg/Fruits/img5.png',
      '/projectimg/Fruits/img6.png',
      '/projectimg/Fruits/img8.png',
      '/projectimg/Fruits/img9.png',
    ],
  },
  {
    title: 'Fruits-Import-Export Host',
    desc: 'Fruits hosted version.',
    tech: ['MERN STACK'],
    category: 'web-development',
    images: [
      '/projectimg/fruitshostimg/img1.png',
      '/projectimg/fruitshostimg/img2.png',
      '/projectimg/fruitshostimg/img3.png',
      '/projectimg/fruitshostimg/img4.png',
      '/projectimg/fruitshostimg/img5.png',
      '/projectimg/fruitshostimg/img6.png',
    ],
  },
  {
    title: 'Z-Desk',
    desc: 'Z-Desk helpdesk system.',
    tech: ['MERN STACK'],
    category: 'web-development',
    images: [
      '/projectimg/Z-desk/img1.png',
      '/projectimg/Z-desk/img2.png',
      '/projectimg/Z-desk/img3.png',
      '/projectimg/Z-desk/img4.png',
      '/projectimg/Z-desk/img5.png',
      '/projectimg/Z-desk/img6.png',
      '/projectimg/Z-desk/img7.png',
      '/projectimg/Z-desk/img8.png',
    ],
  },
   {
    title: 'Deep Learning',
    desc: '',
    tech: ['CNN,Fall Detection,Wifi CSI, Multi-Model Comparison'],
    category: 'ai-ml',
    images: [
      '/projectimg/aiml/img1.png',
      '/projectimg/aiml/img2.png',
      '/projectimg/aiml/img3.png',
      '/projectimg/aiml/img4.png',
      '/projectimg/aiml/img5.png',
      '/projectimg/aiml/img7.jpeg',
     
    ],
  },
   {
    title: 'Deep Learning',
    desc: '',
    tech: ['CNN,Fall Detection,Wifi CSI, Multi-Model Comparison'],
    category: 'ai-ml',
    images: [
      
       '/projectimg/aiml/aiml1/img2.png',
       '/projectimg/aiml/aiml1/img3.png',
       '/projectimg/aiml/aiml1/img1.png',
     
     
    ],
  },
     {
    title: 'Robotics',
    desc: '',
    tech: ['ROS2,ARK Framework,Robot Operting System,Autonomous'],
    category: 'robotics',
    images: [
      
       '/projectimg/robotics/img1.png',
        '/projectimg/robotics/img2.png',
         '/projectimg/robotics/img3.png',
          '/projectimg/robotics/img3.png',
           '/projectimg/robotics/img4.png',
            '/projectimg/robotics/img5.png',
             '/projectimg/robotics/img6.png',
      
     
     
    ],
  },
  
 

 

  
]

/* ================= FILTER CONFIG ================= */
type FilterKey = 'all' | 'ai-ml' | 'web-development' | 'robotics'

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all',              label: 'All Projects'     },
  { key: 'ai-ml',            label: 'AI / ML'          },
  { key: 'web-development',  label: 'Web Development'  },
  { key: 'robotics',         label: 'Robotics'         },
]

/* ================= PAGE ================= */
export default function Projects() {
  const [active, setActive] = useState<FilterKey>('all')

  const filtered =
    active === 'all'
      ? projects
      : projects.filter((p) => p.category === active)

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        My <span>Projects</span>
      </h1>

      {/* FILTER TABS */}
      <div className={styles.filterRow}>
        {filters.map((f) => (
          <button
            key={f.key}
            className={`${styles.filterBtn} ${active === f.key ? styles.filterActive : ''}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* GRID */}
      {filtered.length === 0 ? (
        <p className={styles.empty}>No projects in this category yet.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((p, i) => (
            <ProjectCard key={i} project={p} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ================= CARD ================= */
function ProjectCard({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)

  return (
    <div className={styles.card}>
      {/* MAIN IMAGE */}
      <div className={styles.imgBox}>
        <Image
          src={project.images[index]}
          alt={project.title}
          fill
          className={styles.img}
        />
        <button
          className={styles.nextBtn}
          onClick={() => setIndex((prev) => (prev + 1) % project.images.length)}
        >
          ➡
        </button>
      </div>

      {/* THUMBNAILS */}
      <div className={styles.thumbRow}>
        {project.images.map((img, i) => (
          <div
            key={i}
            className={`${styles.thumb} ${i === index ? styles.active : ''}`}
            onClick={() => setIndex(i)}
          >
            <Image src={img} alt="thumbnail" fill className={styles.img} />
          </div>
        ))}
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        <h2>{project.title}</h2>
        <p>{project.desc}</p>

        <div className={styles.tech}>
          {project.tech.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
