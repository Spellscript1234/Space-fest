import styles from './page.module.css'

const teamData = [
  { id: 1, name: "Arjun Rao", role: "Event Lead", photo: "https://img.icons8.com/?size=100&id=2tt31WTlVrM9&format=png&color=000000" },
  { id: 2, name: "Sneha Kapoor", role: "Event Head", photo: "https://img.icons8.com/?size=100&id=t0Hkf08tPqDv&format=png&color=000000" },
  { id: 3, name: "Vikram Singh", role: "Event subhead", photo: "https://img.icons8.com/?size=100&id=2tt31WTlVrM9&format=png&color=000000" },
  { id: 4, name: "Arjun Rao", role: "Tech Lead", photo: "https://img.icons8.com/?size=100&id=oS6NgSTpZMrg&format=png&color=000000" },
  { id: 5, name: "Sneha Kapoor", role: "Tech Head", photo: "https://img.icons8.com/?size=100&id=oS6NgSTpZMrg&format=png&color=000000" },
  { id: 6, name: "Vikram Singh", role: "Tech subhead", photo: "https://img.icons8.com/?size=100&id=oS6NgSTpZMrg&format=png&color=000000" },
  { id: 7, name: "Arjun Rao", role: "Photography Lead", photo: "https://img.icons8.com/?size=100&id=undefined&format=png&color=000000" },
  { id: 8, name: "Sneha Kapoor", role: "Photography Head", photo: "https://img.icons8.com/?size=100&id=mpvvB9zmt8BR&format=png&color=000000" },
  { id: 9, name: "Vikram Singh", role: "Publicity", photo: "https://www.holosgen.com/jobs-and-careers/placeholder-team/" },
];

export default function TeamsPage() {
  return (
    <div className={styles.teams}>
    <div className={styles.container}>
      <h1 className={styles.title}>Stars of our galaxy</h1>
      <div className={styles.teamGrid}>
        {teamData.map(member => (
          <div key={member.id} className={styles.teamCard}>
            <div className={styles.photoFrame}>
              <img src={member.photo} alt={member.name} />
            </div>
            <h3>{member.name}</h3> 
            <p>{member.role}</p> 
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}