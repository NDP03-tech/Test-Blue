import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListPage from "./pages/ListPage";
import LoadingPage from "./pages/LoadingPage";
import ErrorPage from "./pages/ErrorPage";
import DetailsPostPage from "./pages/DetailsPostPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/listpost" element={<ListPage />} />
        <Route path="/detail-post/:id" element={<DetailsPostPage />} />
        <Route path="/loading" element={<LoadingPage />} />
        <Route path="/error" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
