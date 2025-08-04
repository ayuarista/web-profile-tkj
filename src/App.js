import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Header from "./templates/Header.jsx"
import Footer from "./templates/Footer.jsx";
import Guru from "./pages/Guru.jsx"
import XTKJ1 from "./pages/Kelas/X/X-TKJ1.jsx";
import XTKJ2 from "./pages/Kelas/X/X-TKJ2.jsx";
import XTKJ3 from "./pages/Kelas/X/X-TKJ3.jsx";
import XITKJ1 from "./pages/Kelas/XI/XI-TKJ1.jsx";
import XITKJ2 from "./pages/Kelas/XI/XI-TKJ2.jsx";
import XIITKJ1 from "./pages/Kelas/XII/XII-TKJ1.jsx";
import XIITKJ2 from "./pages/Kelas/XII/XII-TKJ2.jsx";
import XIITKJ3 from "./pages/Kelas/XII/XII-TKJ3.jsx";
import ScrollToTop from "./components/molecules/ScrollToTop.jsx";
import { useState } from "react";
import Coba from "./pages/coba"
import LatihanBolaJelek from "./pages/LatihanBolaJelek"
import Cbaa from "./pages/cbaa"
function App() {
  const [user, setUser] = useState(null);
  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };
  return (
    <Router>
      <ScrollToTop />  
      <Header user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/sign-in" element={<SignIn onLogin={handleLogin} />}/>
        <Route path="/sign-up" element={<SignUp/>} />

        <Route path="/guru" element={<Guru />}/>
        {/* X */}
        <Route path="/X-TKJ/X-TKJ1" element={<XTKJ1 />}/>
        <Route path="/X-TKJ/X-TKJ2" element={<XTKJ2 />}/>
        <Route path="/X-TKJ/X-TKJ3" element={<XTKJ3 />}/>
        {/* XI */}
        <Route path="/XI-TKJ/XI-TKJ1" element={<XITKJ1 />}/>
        <Route path="/XI-TKJ/XI-TKJ2" element={<XITKJ2 />}/>
        {/* XII */}
        <Route path="/XII-TKJ/XII-TKJ1" element={<XIITKJ1 />}/>
        <Route path="/XII-TKJ/XII-TKJ2" element={<XIITKJ2 />}/>
        <Route path="/XII-TKJ/XII-TKJ3" element={<XIITKJ3 />}/>
        <Route path="/coba" element={<Coba />}/>
        <Route path="/LatihanBolaJelek" element={<LatihanBolaJelek />}/>
        <Route path="/cbaa" element={<Cbaa />}/>
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App;