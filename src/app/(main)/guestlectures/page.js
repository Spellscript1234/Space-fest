import styles from './page.module.css'

const data=[{id:1, name:"Ansys workshop " ,topic:"Ansys", url:"https://img.icons8.com/?size=100&id=2tt31WTlVrM9&format=png&color=000000", mode:"offline"},
  {id:2, name:"Dr V. Narayanan" ,topic:"Reseacrch in space ", url:"https://img.icons8.com/?size=100&id=2tt31WTlVrM9&format=png&color=000000", mode:"online"},
  {id:3, name:"Data analytics" ,topic:"Data analytics" ,url:"https://img.icons8.com/?size=100&id=2tt31WTlVrM9&format=png&color=000000", mode:"offline"},
]

export default function GuestLectures() {
  return (
    <div className={styles.container}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>Guest Lectures</h1>
        <ul className={styles.cards}>
          {data.map((lecture) => (
            <li key={lecture.id} className={styles.card}>
              {lecture.url && (
                <img src={lecture.url} alt={lecture.name} className={styles.image} />
              )}
              <h2>{lecture.name}</h2>
              <p>{lecture.topic}</p>
              <p>{lecture.mode}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}