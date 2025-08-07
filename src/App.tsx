import { Routes, Route } from "react-router-dom";
import RandomQuotes from "./pages/RandomQuotes";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import MarkdownPreview from "./pages/MarkdownPreview";
import DrumMachine from "./pages/DrumMachine";
import Calculator from "./pages/Calculator";
import Clock25 from "./pages/Clock25";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/randomquotes" element={<RandomQuotes />} />
      <Route path="/markdownpreview" element={<MarkdownPreview />} />
      <Route path="/drummachine" element={<DrumMachine />} />
      <Route path="/calculator" element={<Calculator />} />
      <Route path="/clock25" element={<Clock25 />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
