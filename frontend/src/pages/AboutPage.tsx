import "../features/home/home.css";
import Page from "../components/Page.tsx";
import AboutPreviewSection from "../features/home/AboutPreviewSection.tsx";

function AboutPage() {
    return (
        <Page title="About Devin Collins" description="Background, goals, and certificates of Devin Collins.">
            <AboutPreviewSection full/>
        </Page>
    );
}

export default AboutPage;
