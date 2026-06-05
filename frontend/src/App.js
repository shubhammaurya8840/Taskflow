import React, { useState } from "react";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import AppPage from "./pages/AppPage";

export default function App() {
  const [page, setPage] = useState("landing");
  return page === "landing"
    ? <LandingPage onStart={() => setPage("app")} />
    : <AppPage onHome={() => setPage("landing")} />;
}
