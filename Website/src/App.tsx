import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import Insurance from "./Pages/Insurance";
import NewPatient from "./Pages/NewPatient";
import NotFound from "./Pages/NotFound";
import Contact from "./Pages/Contact";


export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-indigo-100 selection:text-indigo-800">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <Routes>
          <Route index element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/insurance" element={<Insurance />} />
          <Route path="/new-patient" element={<NewPatient />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
