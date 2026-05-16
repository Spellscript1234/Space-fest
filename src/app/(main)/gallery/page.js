import styles from "./page.module.css";

const photos = [
  { id: 1, url: "https://via.placeholder.com/400x300", title: "NSSC 2024" },
  { id: 2, url: "https://via.placeholder.com/300x500", title: "Astronomy Night" },
  { id: 3, url: "https://via.placeholder.com/400x400", title: "Workshop Alpha" }
];

export default function GalleryPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Memory Archives</h1> [cite: 15]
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