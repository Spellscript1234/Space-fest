import styles from "./page.module.css";

export default function ContactPage() {
  return (
      <div className={styles.container}>
        <div className={styles.overlay}>
          <div className={styles.contactBox}>
            <h1>Comms Channel</h1>
            <form className={styles.spaceForm}>
              <input type="text" placeholder="Identity (Name)" required />
              <input type="email" placeholder="Signal (Email)" required />
              <textarea placeholder="Message to Control..." rows="5"></textarea>
              <button type="submit" className={styles.launchBtn}>Launch Message</button>
            </form>
          </div>
        </div>
    </div>
  );
}