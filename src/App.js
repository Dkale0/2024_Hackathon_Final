import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import ContentSection from "./ContentSection";
import ADOModule from "./ADOModule";
import Dashboard from "./Dashboard";
import ADOCardGame from "./pages/ADOCardGame"; 
import MainGame from "./pages/MainGame"; 
import { useModules } from './hooks/useModules'; 
import "./CSS/App.css";

const Layout = () => {
  const {
    modules,
    selectedCategory,
    setSelectedCategory,
    selectedModule,
    selectedComponent,
    setSelectedComponent,
    toggleFavorite,
    startModule,
    handleBack
  } = useModules();

  const location = useLocation();

  const shouldShowLayout = !["/main-game", "/ado-game"].includes(location.pathname);

  return (
    <div className="app-container">
      {shouldShowLayout && (
        <>
          <Header userName="Harry the Hare" />
          <Sidebar 
            setSelectedCategory={setSelectedCategory} 
            selectedCategory={selectedCategory} 
            setSelectedComponent={setSelectedComponent} 
          />
        </>
      )}
      <div className="main-content">
        <Routes>
          <Route path="/" element={
            shouldShowLayout ? (
              selectedComponent === "Dashboard" ? (
                <Dashboard />
              ) : selectedComponent === "ADOModule" ? (
                <ADOModule 
                  module={selectedModule} 
                  onBack={handleBack}
                  toggleFavorite={toggleFavorite}
                />
              ) : (
                <ContentSection
                  category={selectedCategory}
                  modules={modules}
                  toggleFavorite={toggleFavorite}
                  startModule={startModule}
                  selectedComponent={selectedComponent}
                />
              )
            ) : null // Do not render anything if the route is main-game or ado-game
          } />
          <Route path="/main-game" element={<MainGame />} />
          <Route path="/ado-game" element={<ADOCardGame />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
