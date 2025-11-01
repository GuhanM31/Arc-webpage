import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Design from "./components/Design";
import Feature from "./components/Feature";
import Process from "./components/Process";
import Team from "./components/Team";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Measurement from "./components/Measurement";

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page (your main sections) */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <Design />
              <Feature />
              <Process />
              <Team />
              <Portfolio />
              <Contact />
            </>
          }
        />

        {/* Measurement Page */}
        <Route path="/Measurement" element={<Measurement />} />
      </Routes>
    </Router>
  );
}

export default App;

