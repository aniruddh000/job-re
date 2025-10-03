"use client";

import React from "react";
import {
  LayoutDashboard,
  Briefcase,
  BookOpen,
  TrendingUp,
  MessageSquare,
  User,
  ClipboardCheck,
  Video,
  LogOut,
  Target,
} from "lucide-react";

// Navigation Component
export default function Sidebar({ activeTab, setActiveTab, language, theme }) {
  const navItems = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      label: language === "hi" ? "डैशबोर्ड" : "Dashboard",
    },
    {
      id: "assessment",
      icon: ClipboardCheck,
      label: language === "hi" ? "स्व-मूल्यांकन" : "Self Assessment",
    },
    {
      id: "interview",
      icon: Video,
      label: language === "hi" ? "मॉक इंटरव्यू" : "Mock Interview",
    },
    {
      id: "internships",
      icon: Briefcase,
      label: language === "hi" ? "इंटर्नशिप" : "Internships",
    },
    {
      id: "preparation",
      icon: BookOpen,
      label: language === "hi" ? "तैयारी संसाधन" : "Preparation",
    },
    {
      id: "trends",
      icon: TrendingUp,
      label: language === "hi" ? "बाजार रुझान" : "Market Trends",
    },
    {
      id: "community",
      icon: MessageSquare,
      label: language === "hi" ? "समुदाय" : "Community",
    },
    {
      id: "profile",
      icon: User,
      label: language === "hi" ? "प्रोफ़ाइल" : "Profile",
    },
  ];

  return (
    <aside
      className={`w-64 ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-r flex flex-col`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-6">
        <div className="w-8 h-8 rounded-full bg-[#FF6B35] flex items-center justify-center">
          <Target className="w-5 h-5 text-white" />
        </div>
        <span
          className={`font-bold text-xl ${theme === "dark" ? "text-white" : "text-gray-900"}`}
        >
          Vritti
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 py-3 px-3 rounded-lg text-left transition-colors ${
              activeTab === item.id
                ? "bg-[#FF6B35] text-white shadow-lg"
                : theme === "dark"
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div
        className={`p-4 border-t ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
      >
        <div className="flex items-center gap-3">
          <img
            src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1"
            alt="Diya Sharma"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <p
              className={`font-medium text-sm ${theme === "dark" ? "text-white" : "text-gray-900"}`}
            >
              Diya Sharma
            </p>
            <p
              className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
            >
              PM Aspirant
            </p>
          </div>
          <LogOut
            className={`h-5 w-5 ${theme === "dark" ? "text-gray-400 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"} cursor-pointer transition-colors`}
          />
        </div>
      </div>
    </aside>
  );
}
