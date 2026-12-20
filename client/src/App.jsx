import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Assistant from "./pages/Assistant";
import Assessment from "./pages/Assessment";
import Quiz from "./pages/Quiz";
import Emergency from "./pages/Emergency";
import NotFound from "./pages/NotFound";

export default function App() {
  return <div className="flex min-h-screen flex-col">
    <Navbar/>
    <main className="flex-1"><Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/learn" element={<Learn/>}/>
      <Route path="/assistant" element={<Assistant/>}/>
      <Route path="/assessment" element={<Assessment/>}/>
      <Route path="/quiz" element={<Quiz/>}/>
      <Route path="/emergency" element={<Emergency/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes></main>
    <Footer/>
  </div>;
}