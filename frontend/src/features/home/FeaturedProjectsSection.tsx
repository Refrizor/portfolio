type Project = {
    name: string,
    kind?: string | null,
    description: string | null,
    tools?: string,
    url: string,
    hidden?: boolean
};

const projects: Project[] = [
    {
        name: "Inferris API", kind: "My main backend project · In development",
        description: "I’m building the shared backend for Inferris and its Argus staff panel, covering player profiles, moderation, server sessions, and staff access. A big part of the work is keeping identity, authentication, and permissions separate as those systems meet.",
        tools: "TypeScript, Node.js, Express, PostgreSQL, Redis, Kysely, Zod, OpenAPI",
        url: "https://github.com/inferris-com/inferris-api"
    },
    {
        name: "Inferris Plugins", kind: "Minecraft network systems",
        description: "Core plugins for Paper and Velocity that track player connections and server transfers, report server performance, enforce lockdowns, and moderate in-game chat. Shared Java services integrate the plugins with the Inferris API, while Redis events trigger live ban enforcement and notify staff of new reports.",
        tools: "Java, Gradle, OpenAPI, Inferris API",
        url: "https://github.com/inferris-com/plugins"
    },
    {
        name: "Time Tools", kind: "A small, useful thing",
        description: "A Java Swing desktop tool for generating and converting Unix timestamps. Sometimes I just want to make an everyday task easier.",
        tools: "Java, Swing", url: "https://github.com/Refrizor/timetools-gui"
    },
    {
        name: "IBM Developer Capstone", kind: "Coursework",
        description: "A car dealership demo that brought together a Django application, React frontend, and Express backend. My full-stack capstone for the IBM developer program.",
        tools: "Django, React, Express, MongoDB", url: "https://github.com/Refrizor/xrwvm-fullstack_developer_capstone"
    }
];

function FeaturedProjectsSection() {
    return (
        <section id="projects" className="work-section" aria-labelledby="work-title">
            <h2 id="work-title">A few things I’m working on</h2>
            <article id="inferris-api" className="project project--featured">
                <div className="project-heading">
                    <h3>Inferris API</h3>
                    <span className="project-context">Where most of my time goes lately</span>
                </div>
                <p className="project-intro">The backend for my cross-platform network and its Argus staff panel.</p>
                <div className="project-writeup">
                    <div>
                        <p>I’m bringing identity, moderation, server operations, and administrative
                            workflows together through a REST API. It’s the project where I get
                            to spend the most time on the engineering I enjoy.</p>
                        <p>The interesting part is the boundaries. A person, a Mojang player,
                            a staff account, and an automated service aren’t interchangeable.
                            Figuring out what each owns - and what each can do - actually shapes the API.</p>
                        <p className="project-tools">TypeScript · Express · PostgreSQL · Redis · Kysely · Zod ·
                            OpenAPI</p>
                        <a className="code-link" href="https://github.com/inferris-com/inferris-api" target="_blank"
                           rel="noopener noreferrer" aria-label="Read Inferris API code on GitHub">Read the code <span
                            aria-hidden="true">↗</span></a>
                    </div>
                    <aside className="engineering-notes" aria-label="Inferris engineering notes">
                        <h4>What I’m figuring out</h4>
                        <ul>
                            <li>Keeping actor identities separate from player and staff accounts.</li>
                            <li>Scoping access across API keys, staff roles, and Minecraft sessions.</li>
                            <li>Using PostgreSQL for domain history and Redis for session-backed services.</li>
                        </ul>
                    </aside>
                </div>
            </article>
            <div className="project-list">
                {projects.map(project => (
                    <article className="project project--small" key={project.name}>
                        <div>
                            <h3><a className="project-title-link" href={project.url} target="_blank"
                                   rel="noopener noreferrer"
                                   aria-label={`View ${project.name} on GitHub`}>
                                {project.name}<span aria-hidden="true">↗</span>
                            </a></h3>
                            {project.kind && (<p className="project-context">{project.kind}</p>)}
                        </div>
                        <div>
                            <p>{project.description}</p>
                            {project.tools && (<p className="project-tools">{project.tools}</p>)}
                        </div>
                    </article>
                ))}
            </div>
            <p className="source-note">This website is a project too. <a href="https://github.com/Refrizor/portfolio"
                                                                         target="_blank" rel="noopener noreferrer">You
                can look around the source.</a></p>
        </section>
    );
}

export default FeaturedProjectsSection;
