'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './projects.module.css'

type Category = 'AI/ML' | 'Web Development' | 'Robotics'

interface Project {
  title: string
  desc: string
  tech: string[]
  images: string[]
  category: Category
}

const projects: Project[] = [
  {
    title: 'Fruits Import Export',
    desc: 'Fruits Import Export system.',
    tech: ['MERN STACK'],
    category: 'Web Development',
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
    desc: 'Fruits.',
    tech: ['MERN STACK'],
    category: 'Web Development',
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
    desc: 'Z-Desk.',
    tech: ['MERN STACK'],
    category: 'Web Development',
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
  // AI/ML project add karo yahan:
  // { title: '...', desc: '...', tech: ['Python'], category: 'AI/ML', images: [...] },
   {
    title: 'Human Activity Dectection With WIFI Singnal Using Deep Learning ',
    desc: 'Tri Modelities dataset ,Transformer model,federated learning,MAML  ',
    tech: ['Deep Learning'],
    category: 'AI/ML',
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
    title: 'Multi Models Comparing Based On CNN ',
    desc: 'Restnet Densenet,Simple CNN,Complex CNN  ',
    tech: ['Deep Learning'],
    category: 'AI/ML',
    images: [
      '/projectimg/aiml/aiml1/img1.png',
          '/projectimg/aiml/aiml1/img2.png',
       '/projectimg/aiml/aiml1/img3.png',
      
      
     
    ],
  },
  // Robotics project add karo yahan:
  // { title: '...', desc: '...', tech: ['ROS'], category: 'Robotics', images: [...] },
  {
    title: 'Frenka emica robotics Arm Simulation ',
    desc: 'Ark Framework,Python libararies,Ubantu   ',
    tech: ['robotics'],
    category: 'Robotics',
    images: [
      '/projectimg/robotics/img1.png',
       '/projectimg/robotics/img2.png',
         '/projectimg/robotics/img3.png',
            '/projectimg/robotics/img4.png',
            '/projectimg/robotics/img5.png',
            '/projectimg/robotics/img6.png',

          
      
      
     
    ],
  },
]

const CATEGORIES: Category[] = ['AI/ML', 'Web Development', 'Robotics']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('Web Development')
  const filtered = projects.filter((p) => p.category === activeCategory)

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>My <span>Projects</span></h1>

      <div className={styles.categoryTabs}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`${styles.tabBtn} ${activeCategory === cat ? styles.tabActive : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((p, i) => <ProjectCard key={i} project={p} />)}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>No projects yet in <strong>{activeCategory}</strong>. Coming soon!</p>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)

  return (
    <div className={styles.card}>
      <div className={styles.imgBox}>
        <Image src={project.images[index]} alt={project.title} fill className={styles.img} />
        <button
          className={styles.nextBtn}
          onClick={() => setIndex((prev) => (prev + 1) % project.images.length)}
        >➡</button>
      </div>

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

      <div className={styles.content}>
        <h2>{project.title}</h2>
        <p>{project.desc}</p>
        <div className={styles.tech}>
          {project.tech.map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}