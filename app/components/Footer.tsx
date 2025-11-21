export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "2rem",
        padding: "1rem",
        borderTop: "1px solid #ccc",
        textAlign: "center",
      }}
    >
      © {new Date().getFullYear()} The Lord of the Rings Mini App
    </footer>
  );
}
