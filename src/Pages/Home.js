import HTbody from '../Components/Home/HTbody';
import HCarousel from '../Components/Home/HCarousel';

export default function Home() {
  return (
    <div className="page" style={styles.page}>
      <HTbody />
      <HCarousel style={styles.carousel} />
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "200px",
  },

};