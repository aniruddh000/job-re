"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Dashboard from "../components/dashboard/Dashboard";
import SelfAssessment from "../components/assessment/SelfAssessment";
import MockInterview from "../components/interview/MockInterview";
import Internships from "../components/internships/Internships";
import Preparation from "../components/preparation/Preparation";
import Trends from "../components/trends/Trends";
import Community from "../components/community/Community";
import Profile from "../components/profile/Profile";
import Chatbot from "../components/Chatbot";

// Main App Component
export default function VrittiApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState("light");

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("vritti-theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("vritti-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard language={language} theme={theme} />;
      case "assessment":
        return <SelfAssessment language={language} theme={theme} />;
      case "interview":
        return <MockInterview language={language} theme={theme} />;
      case "internships":
        return <Internships language={language} theme={theme} />;
      case "preparation":
        return <Preparation language={language} theme={theme} />;
      case "trends":
        return <Trends language={language} theme={theme} />;
      case "community":
        return <Community language={language} theme={theme} />;
      case "profile":
        return <Profile language={language} theme={theme} />;
      default:
        return <Dashboard language={language} theme={theme} />;
    }
  };

  return (
    <div
      className={`min-h-screen flex ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        theme={theme}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          setTheme={setTheme}
        />
        <main className="flex-1 overflow-y-auto">{renderContent()}</main>
      </div>

      {/* Chatbot Component */}
      <Chatbot language={language} theme={theme} />
    </div>
  );
}
