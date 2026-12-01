type StackGroup = {
    title: string;
    technologies: string[];
};

const groups: StackGroup[] = [
    {
        title: "Backend & APIs",
        technologies: ["Express", "Django", "Flask", "Zod", "OpenAPI", "Swagger", "Postman"],
    },
    {
        title: "Languages",
        technologies: ["Java", "TypeScript", "JavaScript", "Python"]
    },
    {
        title: "Data & storage",
        technologies: ["PostgreSQL", "Redis", "MySQL", "SQLite", "MongoDB"]
    },
    {
        title: "Frontend",
        technologies: ["React", "Redux", "Bootstrap"]
    },
    {
        title: "Testing & analysis",
        technologies: ["Jest", "JUnit 5", "NumPy", "pandas"]
    },
    {
        title: "Tooling & delivery",
        technologies: ["Git", "GitHub Actions", "Docker", "Kubernetes", "Cloudflare Workers"]
    }
];

function TechnicalStackSection() {
    return (
        <section id="stack" className="tools-section" aria-label="Technical background">
            <details className="tools-disclosure">
                <summary>Other tools I’ve spent time with</summary>
                <p className="tools-intro">The projects above show what I’m using now. Along the way,
                    I’ve also worked with these languages, frameworks, and tools.</p>
                <dl className="tools-list">
                    {groups.map(group => (
                        <div key={group.title}>
                            <dt>{group.title}</dt>
                            <dd>{group.technologies.join(", ")}</dd>
                        </div>
                    ))}
                    <div><dt>Environments</dt><dd>Linux (Ubuntu, Fedora), macOS, Windows</dd></div>
                </dl>
            </details>
        </section>
    );
}
export default TechnicalStackSection;
