const otherProjects = [
    {
        name: "Pulsacod",
        status: "In progress",
        description: "A monitoring project for Minecraft servers. I’m exploring uptime, heartbeats, and player-session tracking, with more of the tooling still planned.",
        tags: ["TypeScript", "Java", "PostgreSQL", "Redis"],
        url: "https://github.com/Refrizor/pulsacod"
    },
    {
        name: "IBM Developer Capstone",
        status: "Capstone",
        description: "A full-stack car dealership demo bringing together a Django application, React frontend, and Express backend.",
        tags: ["Django", "React", "Express", "MongoDB"],
        url: "https://github.com/Refrizor/xrwvm-fullstack_developer_capstone"
    },
    {
        name: "Time Tools",
        status: "Java utility",
        description: "A small Java Swing desktop tool for generating and converting Unix timestamps. Sometimes I just want to make an everyday task easier.",
        tags: ["Java", "Swing", "Open-source"],
        url: "https://github.com/Refrizor/timetools-gui"
    }
];

const inferrisStack = ["TypeScript", "Express", "PostgreSQL", "Redis", "Kysely", "Zod", "OpenAPI"];

function FeaturedProjectsSection() {
    return (
        <section id="projects" className="content-section">
            <div className="container">
                <div className="section-heading mb-4 mb-lg-5">r
                    <p className="eyebrow mb-2">Selected work</p>
                    <h2>Things I’m building</h2>
                    <p>Some are finished, some are still taking shape. All have taught me something.</p>
                </div>

                <article id="inferris-api" className="project-feature mb-5">
                    <div className="row g-4 g-lg-5">
                        <div className="col-lg-7">
                            <p className="eyebrow mb-3">Current focus · Active development</p>
                            <h3 className="project-feature__title mb-3">Inferris API</h3>
                            <p className="project-feature__intro mb-3">
                                I’m developing the backend for the Inferris Minecraft network and Argus staff panel.
                                It brings identity, moderation, server operations, and administrative workflows
                                together through a REST API.
                            </p>
                            <p className="project-feature__copy mb-0">
                                The interesting part for me is figuring out the boundaries: what makes a person,
                                player, staff account, or automated service distinct, and how each should interact
                                without blurring ownership or permissions.
                            </p>
                        </div>
                        <div className="col-lg-5 d-lg-flex align-items-lg-center">
                            <div className="project-feature__notes w-100">
                                <h4>Engineering I’m working through</h4>
                                <ul>
                                    <li>Separate actor identities from Minecraft players and staff accounts.</li>
                                    <li>Scope access across API keys, staff roles, and Minecraft sessions.</li>
                                    <li>Use PostgreSQL for domain history and Redis for session-backed services.</li>
                                </ul>
                                <a className="project-link" href={"https://github.com/inferris-com/inferris-api"} target="_blank" rel="noopener noreferrer" aria-label={`View Inferris API on GitHub`}>
                                    View code on GitHub <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex flex-wrap gap-2 mt-4 pt-3 project-feature__stack">
                        {inferrisStack.map(tag => <span className="badge project-tag" key={tag}>{tag}</span>)}
                    </div>
                </article>

                <div className="other-work-heading mb-4">
                    <h3>Other projects</h3>
                    <p>Smaller tools, experiments, and coursework along the way.</p>
                </div>
                <div className="row g-4">
                    {otherProjects.map(project => (
                        <div className="col-md-6 col-lg-4" key={project.name}>
                            <article className="card project-card h-100">
                                <div className="card-body d-flex flex-column p-4">
                                    <p className="project-status mb-3">{project.status}</p>
                                    <h4 className="h5 mb-3">{project.name}</h4>
                                    <p className="project-description mb-4">{project.description}</p>
                                    <div className="d-flex flex-wrap gap-2 mt-auto mb-4">
                                        {project.tags.map(tag => <span className="badge project-tag" key={tag}>{tag}</span>)}
                                    </div>
                                    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`}>
                                        View code on GitHub <span aria-hidden="true">↗</span>
                                    </a>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
                <p className="project-source-note mt-4 mb-0">
                    This site is a project too. <a href="https://github.com/Refrizor/portfolio" target="_blank" rel="noopener noreferrer">Its source is on GitHub</a>.
                </p>
            </div>
        </section>
    );
}

export default FeaturedProjectsSection;
