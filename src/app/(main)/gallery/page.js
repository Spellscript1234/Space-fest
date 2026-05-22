import styles from "./page.module.css";

const photos = [
  { id: 1, url: "", title: "NSSC 2024" },
  { id: 2, url: "", title: "Astronomy Night" },
  { id: 3, url: "", title: "Workshop Alpha" }
];

export default function GalleryPage() {
  return (
    <div className={styles.container}>
      <div className={styles.overlay}></div>
      <h1 className={styles.title}>Gallery</h1>
      <div className={styles.galleryMasonry}>
        {photos.map(p => (
          <div key={p.id} className={styles.galleryItem}>
            <img src={p.url} alt={p.title} />
            <div className={styles.photoOverlay}>
              <span>{p.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}