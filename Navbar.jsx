import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>SoloDev Library</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/signup">SignUp</Link>
        <Link style={styles.link} to="/signin">SignIn</Link>
        <Link style={styles.link} to="/books">Books</Link>
        <Link style={styles.link} to="/addbook">Add Book</Link>


      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 25px",
    backgroundColor: "#f2f2f2",
    borderBottom: "1px solid #ccc",
  },
  title: { margin: 0 },
  links: { display: "flex", gap: "20px" },
  link: {
    textDecoration: "none",
    color: "black",
    fontWeight: "bold",
  }
};
