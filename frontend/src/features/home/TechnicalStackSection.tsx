type StackGroup = {
    title: string;
    note: string;
    technologies: string[];
    focus?: boolean;
};

const groups: StackGroup[] = [
    {
        title: "Backend & APIs",
        note: "Where I spend most of my time",
        technologies: ["Express", "Django", "Flask", "Zod", "OpenAPI", "Swagger", "Postman"],
        focus: true
    },
    {
        title: "Languages",
        note: "What I write in",
        technologies: ["Java", "TypeScript", "JavaScript", "Python"]
    },
    {
        title: "Data & storage",
        note: "Structured, cached, and explored",
        technologies: ["PostgreSQL", "Redis", "MySQL", "SQLite", "MongoDB"]
    },
    {
        title: "Frontend",
        note: "When the work reaches a screen",
        technologies: ["React", "Redux", "Bootstrap"]
    },
    {
        title: "Testing & analysis",
        note: "Checking behavior and exploring data",
        technologies: ["Jest", "JUnit 5", "NumPy", "pandas"]
    },
    {
        title: "Tooling & delivery",
        note: "From local changes to deployment",
        technologies: ["Git", "GitHub Actions", "Docker", "Kubernetes", "Cloudflare Workers"]
    }
];

function TechnicalStackSection() {
    return (
        <section id="stack" className="content-section stack-section">
            <div className="container">
                <div className="section-heading mb-4 mb-lg-5">
                    <p className="eyebrow mb-2">The technical side</p>
                    <h2>Tools I work with</h2>
                    <p>Backend systems and data modeling are where I feel most at home. The tools vary by project; these are some I’ve worked with along the way.</p>
                </div>

                <div className="stack-rows">
                    {groups.map(group => (
                        <div className={`stack-row${group.focus ? " stack-row--focus" : ""}`} key={group.title}>
                            <div className="stack-row__info">
                                <h3>{group.title}</h3>
                                <p>{group.note}</p>
                            </div>
                            <ul className="stack-skills" aria-label={`${group.title} technologies`}>
                                {group.technologies.map(technology => (
                                    <li className="stack-skill" key={technology}>{technology}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div className="stack-row stack-row--environments">
                        <div className="stack-row__info">
                            <h3>Environments</h3>
                            <p>Where I build and test</p>
                        </div>
                        <ul className="stack-skills" aria-label="Operating systems I work with">
                            <li className="stack-skill">Linux (Ubuntu, Fedora)</li>
                            <li className="stack-skill">macOS</li>
                            <li className="stack-skill">Windows</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TechnicalStackSection;
