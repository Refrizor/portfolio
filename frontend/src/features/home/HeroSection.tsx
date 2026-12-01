function HeroSection() {
    return (
        <section className="introduction" aria-labelledby="intro-title">
            <h1 id="intro-title">Hi, I’m <em>Devin.</em></h1>
            <div className="intro-copy">
                <p>I’m a software developer with a soft spot for backend engineering.
                    Give me a database schema, an API to untangle, or a small problem
                    that could use a tool, and I’m happy.</p>
                <p>I got started writing Minecraft plugins in Java. These days I’m
                    building <a href="#inferris-api">Inferris</a>, working across the stack,
                    and finding my way into game development.</p>
            </div>
            <p className="intro-links">
                <a href="https://github.com/Refrizor" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href="mailto:devin@inferris.com">Say hello <span aria-hidden="true">↗</span></a>
            </p>
        </section>
    );
}
export default HeroSection;
