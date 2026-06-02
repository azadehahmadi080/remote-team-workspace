import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>Remote Workspace</h2>
        <p>A simple collaboration platform for organized remote teams.</p>
      </div>
      <div className="footer-links">
        <Link href="/projects">Projects</Link>
        <Link href="/team">Team Members</Link>
        <Link href="/meetings">Meetings</Link>
        <Link href="/contact">Support</Link>
      </div>
      <div className="socials">
        <span>LinkedIn</span>
        <span>Twitter</span>
        <span>GitHub</span>
      </div>
      <p className="copyright">© 2026 Remote Team Workspace. All rights reserved.</p>
    </footer>
  );
}
