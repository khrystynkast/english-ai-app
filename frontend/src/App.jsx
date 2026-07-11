import { useState } from "react";

import MainLayout from "./layouts/MainLayout";

import TranslatePage from "./pages/TranslatePage";
import HistoryPage from "./pages/HistoryPage";
import SlangPage from "./pages/SlangPage";

export default function App() {
  const [activePage, setActivePage] = useState("translate");

  function renderPage() {
    switch (activePage) {
      case "history":
        return <HistoryPage />;

      case "slang":
        return <SlangPage />;

      default:
        return <TranslatePage />;
    }
  }

  return (
    <MainLayout
      activePage={activePage}
      setActivePage={setActivePage}
    >
      {renderPage()}
    </MainLayout>
  );
}