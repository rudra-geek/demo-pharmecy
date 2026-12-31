export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} <b>Medxpress Pharmacy</b>. All rights reserved.</span>
        <small>Demo interface — verify all pharmacy and stock information before publishing.</small>
      </div>
    </footer>
  );
}
