import styles from './page.module.css'

const data=[{id:1, name:"hel" ,topic:"space"},
  {id:2, name:"hel" ,topic:"space"},
  {id:3, name:"hel" ,topic:"space"},
]
export default function  guestlectures(){
  return(
    <div className={styles.container}>
      <div className={styles.overlay}></div>
      <div className={styles.cards}></div>
    <h2>Coming soon...</h2>
    </div>
  )
}