import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ArticleDetail from "./pages/ArticleDetail";
import AllPosts from "./pages/AllPosts";
import SearchResults from "./pages/SearchResults";
import ComingSoon from "./pages/ComingSoon";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/all-posts" element={<AllPosts />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/radio" element={<ComingSoon />} />
          <Route path="/podcast" element={<ComingSoon />} />
          <Route path="/be-a-writer" element={<ComingSoon />} />
          <Route path="/talk-to-us" element={<ComingSoon />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
