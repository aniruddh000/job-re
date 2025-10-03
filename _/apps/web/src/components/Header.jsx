"use client";

import React from "react";
import { Bell, Search, Globe, Sun, Moon } from "lucide-react";

// Header Component
export default function Header({ language, setLanguage, theme, setTheme }) {
  return (
    <header
      className={`${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b px-6 py-4`}
    >
      <div className="flex items-center justify-between">
        <h1
          className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}
        >
          {language === "hi" ? "डैशबोर्ड" : "Dashboard"}
        </h1>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search
              className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme === "dark" ? "text-gray-400" : "text-gray-400"} h-4 w-4`}
            />
            <input
              type="text"
              placeholder={language === "hi" ? "खोजें..." : "Search..."}
              className={`pl-10 pr-4 py-2 rounded-full border ${
                theme === "dark"
                  ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:ring-[#FF6B35]"
                  : "border-gray-300 bg-white text-gray-900 focus:ring-[#FF6B35]"
              } focus:ring-2 outline-none w-64`}
            />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
              theme === "dark"
                ? "border-gray-600 hover:bg-gray-700 text-gray-300"
                : "border-gray-300 hover:bg-gray-50 text-gray-700"
            } transition-colors`}
            title={
              theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"
            }
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
              theme === "dark"
                ? "border-gray-600 hover:bg-gray-700 text-gray-300"
                : "border-gray-300 hover:bg-gray-50 text-gray-700"
            } transition-colors`}
          >
            <Globe className="h-4 w-4" />
            <span className="text-sm font-medium">
              {language === "en" ? "हिं" : "EN"}
            </span>
          </button>

          {/* Notifications */}
          <button
            className={`relative p-2 rounded-lg ${
              theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
            } transition-colors`}
          >
            <Bell
              className={`h-5 w-5 ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}
            />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#FF6B35] text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
