import {Link} from "react-router-dom";
import ThemeSwitch from "./ThemeSwitch";
function Header() {
    return (
        <header className="site-header">
            <a className="skip-link" href="#main-content">Skip to content</a>
            <nav className="site-nav" aria-label="Main navigation">
                <Link className="site-brand" to="/">Devin Collins<span aria-hidden="true">.</span></Link>
                <div className="header-links">
                    <a href="/#projects">Work</a>
                    <a href="/#about">About</a>
                    <a href="#contact">Contact</a>
                </div>
                <ThemeSwitch/>
            </nav>
        </header>
    );
}
export default Header;
