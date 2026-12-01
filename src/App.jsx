import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { Intro, RouteWipe, RoadRail } from "./components/Motion.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Products from "./pages/Products.jsx";
import Category from "./pages/Category.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Solutions from "./pages/Solutions.jsx";
import SolutionDetail from "./pages/SolutionDetail.jsx";
import Awareness from "./pages/Awareness.jsx";
import Catalogues from "./pages/Catalogues.jsx";
import Contact from "./pages/Contact.jsx";
import Concord from "./pages/Concord.jsx";
import Faqs from "./pages/Faqs.jsx";
import Privacy from "./pages/Privacy.jsx";
import Posts from "./pages/Posts.jsx";
import Post from "./pages/Post.jsx";
import Terms from "./pages/Terms.jsx";
import Events from "./pages/Events.jsx";
import NewsEvents from "./pages/NewsEvents.jsx";
import NotFound from "./pages/NotFound.jsx";

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Intro />
      <RouteWipe pathname={pathname} />
      <RoadRail />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<Category />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="solutions/:id" element={<SolutionDetail />} />
        <Route path="awareness" element={<Awareness />} />
        <Route path="catalogues" element={<Catalogues />} />
        <Route path="concord" element={<Concord />} />
        <Route path="faqs" element={<Faqs />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="blog" element={<Posts kind="blog" />} />
        <Route path="blog/:slug" element={<Post kind="blog" />} />
        <Route path="news" element={<NewsEvents />} />
        <Route path="news/:slug" element={<Post kind="news" />} />
        <Route path="terms" element={<Terms />} />
        <Route path="events" element={<Events />} />
        <Route path="events/:slug" element={<Post kind="events" />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
