import {Outlet, useLocation} from "react-router-dom";
import {useEffect} from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

function RootLayout() {
    const {pathname} = useLocation();
    useEffect(() => {
        if (!window.location.hash) window.scrollTo({top: 0, behavior: "instant"});
    }, [pathname]);

    return (
        <div id="top" className="root-layout">
            <Header/>
            <main id="main-content" className="site-main" tabIndex={-1}>
                <Outlet/>
            </main>
            <Footer/>
        </div>
    );
}

export default RootLayout;
