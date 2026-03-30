import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ComparePage from "./pages/ComparePage";
import CompareJsonPage from "./pages/CompareJsonPage";
import CompareTextPage from "./pages/CompareTextPage";
import CompareCsvPage from "./pages/CompareCsvPage";
import FileComparisonPage from "./pages/FileComparisonPage";
import InvoiceExtractorPage from "./pages/InvoiceExtractorPage";
import { Pricing, Docs, Feedback } from "./pages/OtherPages";

export default function App() {
    return (
        <Router>
            <div className="app-container">
                <Navbar />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/compare" element={<ComparePage />} />
                        <Route path="/compare-json-files-online" element={<CompareJsonPage />} />
                        <Route path="/compare-text-files-online" element={<CompareTextPage />} />
                        <Route path="/compare-csv-files-online" element={<CompareCsvPage />} />
                        <Route path="/invoice-extractor" element={<InvoiceExtractorPage />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
