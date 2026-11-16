function HeroSection() {
    return (
        <section className="hero-section">
            <div className="container py-5">
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="col-lg-8">
                        <p className="eyebrow mb-3">Full-stack software developer</p>
                        <h1 className="hero-title mb-4">Hi, I’m <span>Devin Collins.</span></h1>
                        <p className="hero-copy mb-3">I love making things come to life, from shaping a database schema to connecting an API to something people can use. Backend engineering is where I feel most at home.</p>
                        <p className="hero-story mb-4">I started by tinkering with Minecraft plugins and Java. These days I’m building Inferris, working across the stack, and beginning to explore game development.</p>
                        <div className="d-flex flex-wrap align-items-center gap-3 gap-sm-4">
                            <a className="hero-link hero-link--primary" href="#projects">See what I’m building <span aria-hidden="true">↗</span></a>
                            <a className="hero-link" href="#about">More about me <span aria-hidden="true">↗</span></a>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="hero-note">
                            <p className="eyebrow mb-3">On my desk lately</p>
                            <h2 className="hero-note__title mb-3">Inferris API</h2>
                            <p>A work-in-progress backend connecting identity, moderation, and server operations for the Inferris network. It’s where I get to think through some of my favorite engineering problems.</p>
                            <a href="#inferris-api" className="hero-note__link">A closer look <span aria-hidden="true">↗</span></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
