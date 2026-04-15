import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { useEffect } from "react"
import Header from "./components/headerPage/header"
import HomePage from "./components/homePage/homePage"
import LearnMore from "./components/learnMorePage/learnMore"
import Team from "./components/teamPage/team"
import Stories from "./components/storiesPage/stories"
import Community from "./components/communityPage/community"
import Resources from "./components/resoucesPage/resources"
import Join from "./components/joinThePackPage/join"
import Contact from "./components/contactPage/contact"
import Create from "./components/createPage/create"
import Footer from "./components/footerPage/footer"
import ScrollToTopBtn from "./components/scrollToTop/ScrollToTopBtn"
import { ThemeProvider } from "./context/ThemeContext"

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn-more" element={<LearnMore />} />
          <Route path="/team" element={<Team />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/community" element={<Community />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/join-the-pack" element={<Join />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/build" element={<Create />} />
          <Route path="/create" element={<Create />} />
        </Routes>
        <Footer />
        <ScrollToTopBtn />
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
