import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { SearchPage } from "./components/SearchPage";
import { JobDetailPage } from "./components/JobDetailPage";
import { UserProfilePage } from "./components/UserProfilePage";
import { RecruiterDashboard } from "./components/RecruiterDashboard";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "search":
        return <SearchPage onNavigate={setCurrentPage} />;
      case "job-detail":
        return <JobDetailPage onNavigate={setCurrentPage} />;
      case "profile":
        return <UserProfilePage onNavigate={setCurrentPage} />;
      case "recruiter":
        return <RecruiterDashboard onNavigate={setCurrentPage} />;
      case "login":
        return <LoginPage onNavigate={setCurrentPage} />;
      case "register":
        return <RegisterPage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  // No mostrar header y footer en páginas de autenticación
  const isAuthPage = currentPage === "login" || currentPage === "register";

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!isAuthPage && <Header onNavigate={setCurrentPage} currentPage={currentPage} />}
      <main className="flex-1">
        {renderPage()}
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}
