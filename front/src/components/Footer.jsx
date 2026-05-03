const Footer = () => {
  return (
    <footer style={{ padding: "1rem", background: "#333", color: "#fff", textAlign: "center", border:"none" }}>
      &copy; {new Date().getFullYear()} Notes App
    </footer>
  );
};

export default Footer;
