function Footer() {
    return (
        <footer id="contact" className="site-footer">
            <div className="footer-contact">
                <h2>Say hello.</h2>
                <p>Code, a project, an opportunity, or something interesting—<br className="desktop-break"/>I’m happy to hear from you.</p>
                <a className="footer-email" href="mailto:devin@inferris.com">devin@inferris.com</a>
            </div>
            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Devin Collins</span>
                <div>
                    <a href="https://github.com/Refrizor" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/dev-collins" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
                </div>
            </div>
        </footer>
    );
}
export default Footer;
