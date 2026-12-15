import React, { useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group'
import BgBubbles from "./components/BgBubbles";
import Profile from "./components/Profile";
import Menu from "./components/Menu";
import About from "./pages/About";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
    useLocation
} from "react-router-dom";
import Resume from "./pages/Resume";
import Blog from "./pages/Blog";
import Post from "./pages/Blog/Post";
import Contact from "./pages/Contact";
import BackToTop from "./components/BackToTop";
import { pageTitle } from "./data/blog";

const ToFirstPage = () => <Navigate to="/" replace />;

const routes = [
    { path: '/', name: 'About', Component: About },
    { path: '/resume', name: 'Resume', Component: Resume },
    { path: '/blog', name: 'Blog', Component: Blog },
    { path: '/blog/:slug', name: 'Post', Component: Post },
    { path: '/contact', name: 'Contact', Component: Contact },
    { path: '*', name: 'Unknown address', Component: ToFirstPage }
];

function App() {
    return (
        <>
            <BackToTop />
            <div className="page-wrap">
                <BgBubbles />
                <Router>
                    <Card />
                </Router>
            </div>
        </>
    );
}

const Card = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = pageTitle(pathname);
    }, [pathname]);

    // On phones the profile only shows on the first page, so the others open on their content.
    return (
        <div className={`container ${pathname === '/' ? '' : 'container--inner'}`}>
            <Menu/>
            <Profile/>
            <AnimatedRoutes />
        </div>
    );
};

const AnimatedRoutes = () => {
    const location = useLocation();
    
    return (
        <TransitionGroup className="transition-wrapper">
            <CSSTransition
                classNames="transition"
                timeout={250}
                unmountOnExit
                key={location.pathname}
            >
                <Routes location={location}>
                    {routes.map(({ path, Component }) => (
                        <Route 
                            key={path}
                            path={path}
                            element={<Component />}
                        />
                    ))}
                </Routes>
            </CSSTransition>
        </TransitionGroup>
    );
};

export default App;
