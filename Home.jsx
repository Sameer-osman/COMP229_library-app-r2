export default function Home() {
  return (
    <div style={styles.container}>
      <img 
        src="/logo.png" 
        alt="SoloDev Logo"
        style={styles.logo}
      />

      <h1 style={styles.title}>SoloDev Library</h1>
      <p style={styles.subtitle}>Manage your books easily</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    paddingTop: "50px",
  },
  logo: {
    width: "120px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "18px",
    marginTop: "10px",
  }
};
