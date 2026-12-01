import {Link} from "react-router-dom";
import {Certificates, ProfessionalCertificates} from "./Certificates.tsx";
import Markdown from "../../components/Markdown.tsx";

const bio = [
    `I got into programming after *Minecraft* released. Tinkering with Bukkit and later
    Spigot/Paper plugins was how I learned Java. I wanted to understand how the games
    and communities I spent time in actually worked.`,

    `I later volunteered at *DiamondFire*, an EdTech platform that teaches coding through
    an interactive toolchain. Over several years, I worked on frontend themes, technical
    support, and platform administration. That also meant configuring user access,
    dealing with spam, hosting cross-platform events, and writing internal handbooks.`,

    `In 2023–2024, I worked in pharmaceutical logistics at MD Logistics. My work involved
    cold-chain operations, warehouse automation such as AGV pickers, and deployments to
    Foreign-Trade Zones. Outside work, I was learning asynchronous Java, experimenting
    with Redis caching and Pub/Sub, and getting comfortable with Linux, networking,
    nginx, VPS hosting, and dedicated servers.`,

    `I stepped away from logistics to focus on software engineering and enrolled in IBM’s
    Full Stack Software Developer program. It gave me time to work more systematically
    with JavaScript, Python, testing, CI/CD, and web architecture, using tools such as
    Express, React, Django, Flask, Docker, and Kubernetes. I completed the program on
    June 29, 2026.`,

    `Since 2024, API development and schema modeling have become a particular interest.
    I enjoy working out the shape of the data and building [Express.js](https://expressjs.com)
    applications with validation and clear boundaries. That’s a large part of what keeps
    me working on Inferris.`,

    `Outside programming, I love science, especially cosmology and physics. I’m fascinated
    by psychology, creative writing, and how people think. Game development is something
    I’m only beginning to explore; I’m drawn to the way interactive worlds bring systems
    and stories together. Human and civil rights matter to me. And there’s usually coffee nearby.`
].map(paragraph => paragraph.trim()).join("\n\n");

function AboutPreviewSection({full = false}: {full?: boolean}) {
    return (
        <section id="about" className={`about-section${full ? " about-section--full" : ""}`} aria-labelledby="about-title">
            {full ? <h1 id="about-title">A little more about me</h1> : <h2 id="about-title">How I got here</h2>}
            {full ? <Markdown className="about-copy">{bio}</Markdown> : (
                <div className="about-copy">
                    <p>Minecraft was my way into programming. Tinkering with Bukkit and
                        Spigot/Paper plugins led me to Java, and then to the systems behind
                        the games and communities I cared about.</p>
                    <p>I spent several years volunteering at DiamondFire, working on everything
                        from frontend themes and technical support to platform administration.
                        Later, I worked in pharmaceutical logistics while learning about
                        asynchronous Java, Redis, Linux, and running applications on servers.</p>
                    <p>I eventually stepped away from logistics to focus on software engineering.
                        In June 2026, I completed IBM’s Full Stack Software Developer program.
                        API development and data modeling are where I’ve found my footing.</p>
                    <p>Outside of code: cosmology, physics, psychology, creative writing,
                        and usually coffee. I’m starting to explore game development, too—
                        I like the idea of bringing systems and stories together.</p>
                    <Link to="/about">More about my background <span aria-hidden="true">→</span></Link>
                </div>
            )}
            {full && (
                <div className="personal-goals">
                    <h2>What I’d like to do next</h2>
                    <p>Open-source more of Inferris, ship Pulsacod’s uptime and session tracking,
                        and strengthen my foundation in C++ and algorithms. Longer term,
                        I’m considering an Associate Degree in software engineering or computer science.</p>
                </div>
            )}
            <div className="credentials">
                <h2>Learning</h2>
                <ProfessionalCertificates/>
                <details className="course-details">
                    <summary>Individual course certificates</summary>
                    <div className="course-list"><Certificates/></div>
                </details>
            </div>
        </section>
    );
}
export default AboutPreviewSection;
