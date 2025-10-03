"use client";

import React from "react";
import {
  TrendingUp,
  IndianRupee,
  BarChart3,
  Target,
  Users,
  ArrowUp,
  ArrowDown,
  Star,
} from "lucide-react";

export default function Trends({ language }) {
  const industryStats = [
    {
      title: language === "hi" ? "औसत PM वेतन" : "Average PM Salary",
      value: "₹18.5L",
      change: "+12%",
      trend: "up",
      period: language === "hi" ? "प्रति वर्ष" : "per year",
    },
    {
      title: language === "hi" ? "जॉब ओपनिंग" : "Job Openings",
      value: "2,450",
      change: "+8%",
      trend: "up",
      period: language === "hi" ? "इस महीने" : "this month",
    },
    {
      title: language === "hi" ? "हायरिंग कंपनियां" : "Hiring Companies",
      value: "156",
      change: "+15%",
      trend: "up",
      period: language === "hi" ? "इस क्वार्टर में" : "this quarter",
    },
    {
      title: language === "hi" ? "प्रतियोगिता दर" : "Competition Rate",
      value: "1:8",
      change: "-5%",
      trend: "down",
      period: language === "hi" ? "औसत अनुपात" : "average ratio",
    },
  ];

  const emergingTech = [
    {
      tech: "AI/ML",
      demand: 95,
      growth: "+28%",
      jobs: 450,
      color: "bg-blue-500",
    },
    {
      tech: "Blockchain",
      demand: 75,
      growth: "+18%",
      jobs: 120,
      color: "bg-purple-500",
    },
    {
      tech: "IoT",
      demand: 80,
      growth: "+22%",
      jobs: 200,
      color: "bg-green-500",
    },
    {
      tech: "Cloud Computing",
      demand: 90,
      growth: "+25%",
      jobs: 380,
      color: "bg-orange-500",
    },
    {
      tech: "Cybersecurity",
      demand: 85,
      growth: "+20%",
      jobs: 290,
      color: "bg-red-500",
    },
  ];

  const skillDemand = [
    {
      skill: language === "hi" ? "डेटा एनालिटिक्स" : "Data Analytics",
      demand: 92,
      change: "+15%",
      openings: 890,
    },
    {
      skill: language === "hi" ? "प्रोडक्ट स्ट्रैटेजी" : "Product Strategy",
      demand: 88,
      change: "+12%",
      openings: 750,
    },
    {
      skill: language === "hi" ? "यूजर रिसर्च" : "User Research",
      demand: 85,
      change: "+18%",
      openings: 650,
    },
    {
      skill: language === "hi" ? "टेक्निकल राइटिंग" : "Technical Writing",
      demand: 78,
      change: "+10%",
      openings: 480,
    },
    {
      skill: language === "hi" ? "एजाइल मैनेजमेंट" : "Agile Management",
      demand: 82,
      change: "+14%",
      openings: 520,
    },
  ];

  const topCompanies = [
    {
      name: "Google",
      openings: 45,
      avgSalary: "₹32L",
      rating: 4.8,
    },
    {
      name: "Microsoft",
      openings: 38,
      avgSalary: "₹28L",
      rating: 4.7,
    },
    {
      name: "Amazon",
      openings: 52,
      avgSalary: "₹25L",
      rating: 4.5,
    },
    {
      name: "Meta",
      openings: 22,
      avgSalary: "₹35L",
      rating: 4.6,
    },
    {
      name: "Flipkart",
      openings: 35,
      avgSalary: "₹22L",
      rating: 4.4,
    },
    {
      name: "Zomato",
      openings: 18,
      avgSalary: "₹20L",
      rating: 4.3,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi"
            ? "बाजार रुझान और प्रौद्योगिकी"
            : "Market Trends & Technology"}
        </h2>
        <button className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
          {language === "hi" ? "रिपोर्ट डाउनलोड करें" : "Download Report"}
        </button>
      </div>

      {/* Industry Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {industryStats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-orange-50 text-[#FF6B35]">
                {index === 0 && <IndianRupee className="h-6 w-6" />}
                {index === 1 && <BarChart3 className="h-6 w-6" />}
                {index === 2 && <Users className="h-6 w-6" />}
                {index === 3 && <Target className="h-6 w-6" />}
              </div>
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {stat.trend === "up" ? (
                  <ArrowUp className="h-4 w-4" />
                ) : (
                  <ArrowDown className="h-4 w-4" />
                )}
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.period}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Emerging Technologies */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "उभरती प्रौद्योगिकियां" : "Emerging Technologies"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {emergingTech.map((tech, index) => (
            <div
              key={index}
              className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div
                className={`w-16 h-16 ${tech.color} rounded-full flex items-center justify-center mx-auto mb-3`}
              >
                <span className="text-white font-bold text-lg">
                  {tech.tech.slice(0, 2)}
                </span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{tech.tech}</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {language === "hi" ? "मांग:" : "Demand:"}
                  </span>
                  <span className="font-medium">{tech.demand}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${tech.color}`}
                    style={{ width: `${tech.demand}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span className="text-green-600 font-medium">
                    {tech.growth}
                  </span>
                  <span>
                    {tech.jobs} {language === "hi" ? "जॉब्स" : "jobs"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Demand Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "स्किल्स की मांग" : "Skills in Demand"}
          </h3>
          <div className="space-y-4">
            {skillDemand.map((skill, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-900">
                    {skill.skill}
                  </span>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-600 font-medium">
                      {skill.change}
                    </span>
                    <span className="text-gray-500">{skill.demand}%</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-[#FF6B35] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${skill.demand}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600">
                  {skill.openings}{" "}
                  {language === "hi" ? "खुली पोजीशन" : "open positions"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Hiring Companies */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "टॉप हायरिंग कंपनियां" : "Top Hiring Companies"}
          </h3>
          <div className="space-y-4">
            {topCompanies.map((company, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {company.name[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-900">
                      {company.name}
                    </h4>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-600">
                        {company.rating}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {company.openings}{" "}
                      {language === "hi" ? "ओपनिंग्स" : "openings"}
                    </span>
                    <span className="font-medium text-[#FF6B35]">
                      {company.avgSalary} {language === "hi" ? "औसत" : "avg"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Insights */}
      <div className="bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] rounded-xl p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">
          {language === "hi" ? "बाजार की अंतर्दृष्टि" : "Market Insights"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h4 className="font-medium">
              {language === "hi" ? "तेज़ी से बढ़ते सेक्टर" : "Fast Growing Sectors"}
            </h4>
            <ul className="text-sm opacity-90 space-y-1">
              <li>• {language === "hi" ? "फिनटेक (+35%)" : "FinTech (+35%)"}</li>
              <li>
                • {language === "hi" ? "हेल्थटेक (+28%)" : "HealthTech (+28%)"}
              </li>
              <li>• {language === "hi" ? "एडटेक (+22%)" : "EdTech (+22%)"}</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">
              {language === "hi" ? "हॉट स्किल्स" : "Hot Skills"}
            </h4>
            <ul className="text-sm opacity-90 space-y-1">
              <li>
                •{" "}
                {language === "hi"
                  ? "AI प्रोडक्ट मैनेजमेंट"
                  : "AI Product Management"}
              </li>
              <li>• {language === "hi" ? "ग्रोथ हैकिंग" : "Growth Hacking"}</li>
              <li>• {language === "hi" ? "वेब3 प्रोडक्ट्स" : "Web3 Products"}</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">
              {language === "hi" ? "सैलरी ट्रेंड" : "Salary Trends"}
            </h4>
            <ul className="text-sm opacity-90 space-y-1">
              <li>
                •{" "}
                {language === "hi" ? "एंट्री लेवल: ₹8-12L" : "Entry Level: ₹8-12L"}
              </li>
              <li>
                •{" "}
                {language === "hi" ? "मिड लेवल: ₹15-25L" : "Mid Level: ₹15-25L"}
              </li>
              <li>
                • {language === "hi" ? "सीनियर: ₹30-50L" : "Senior: ₹30-50L"}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
