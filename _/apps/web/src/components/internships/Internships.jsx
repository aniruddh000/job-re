"use client";

import React from "react";
import { Filter, MapPin, Calendar } from "lucide-react";

// Internships Component
export default function Internships({ language }) {
  const internships = [
    {
      company: "Google",
      role: "Product Manager Intern",
      location: "Bangalore",
      stipend: "₹80,000",
      duration: "3 months",
      match: 95,
      applied: false,
      deadline: "15 Dec 2024",
      skills: ["Product Strategy", "Data Analysis", "User Research"],
    },
    {
      company: "Microsoft",
      role: "PM Intern - Azure",
      location: "Hyderabad",
      stipend: "₹75,000",
      duration: "4 months",
      match: 88,
      applied: true,
      deadline: "20 Dec 2024",
      skills: ["Cloud Computing", "Product Management", "Technical Writing"],
    },
    {
      company: "Amazon",
      role: "Product Manager Intern",
      location: "Mumbai",
      stipend: "₹70,000",
      duration: "3 months",
      match: 92,
      applied: false,
      deadline: "18 Dec 2024",
      skills: ["E-commerce", "Analytics", "Customer Focus"],
    },
    {
      company: "Flipkart",
      role: "Product Intern",
      location: "Bangalore",
      stipend: "₹60,000",
      duration: "3 months",
      match: 85,
      applied: true,
      deadline: "25 Dec 2024",
      skills: ["Product Development", "Market Research", "UX Understanding"],
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi" ? "इंटर्नशिप अवसर" : "Internship Opportunities"}
        </h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Filter className="h-4 w-4" />
            {language === "hi" ? "फिल्टर" : "Filter"}
          </button>
          <button className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
            {language === "hi" ? "सभी देखें" : "View All"}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-gray-200">
        <div className="flex flex-wrap gap-4">
          <select className="px-3 py-2 border border-gray-300 rounded-lg">
            <option>{language === "hi" ? "स्थान" : "Location"}</option>
            <option>Bangalore</option>
            <option>Mumbai</option>
            <option>Hyderabad</option>
            <option>Delhi</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg">
            <option>{language === "hi" ? "कंपनी" : "Company"}</option>
            <option>Google</option>
            <option>Microsoft</option>
            <option>Amazon</option>
            <option>Flipkart</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg">
            <option>{language === "hi" ? "अवधि" : "Duration"}</option>
            <option>2-3 months</option>
            <option>3-4 months</option>
            <option>4-6 months</option>
          </select>
        </div>
      </div>

      {/* Internship Listings */}
      <div className="space-y-6">
        {internships.map((internship, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {internship.company[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {internship.role}
                  </h3>
                  <p className="text-gray-600">{internship.company}</p>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    internship.match >= 90
                      ? "bg-green-100 text-green-700"
                      : internship.match >= 80
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {internship.match}% {language === "hi" ? "मैच" : "Match"}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <span className="text-gray-500 text-sm">
                  {language === "hi" ? "स्थान:" : "Location:"}
                </span>
                <p className="font-medium flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  {internship.location}
                </p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">
                  {language === "hi" ? "वेतन:" : "Stipend:"}
                </span>
                <p className="font-medium text-[#FF6B35]">
                  {internship.stipend}/month
                </p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">
                  {language === "hi" ? "अवधि:" : "Duration:"}
                </span>
                <p className="font-medium">{internship.duration}</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">
                  {language === "hi" ? "अंतिम तारीख:" : "Deadline:"}
                </span>
                <p className="font-medium flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  {internship.deadline}
                </p>
              </div>
            </div>

            <div className="mb-4">
              <span className="text-gray-500 text-sm">
                {language === "hi" ? "आवश्यक स्किल्स:" : "Required Skills:"}
              </span>
              <div className="flex flex-wrap gap-2 mt-2">
                {internship.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              {internship.applied ? (
                <button
                  className="px-6 py-2 bg-green-100 text-green-700 rounded-lg font-medium"
                  disabled
                >
                  {language === "hi" ? "आवेदन किया गया" : "Applied"}
                </button>
              ) : (
                <button className="px-6 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors font-medium">
                  {language === "hi" ? "आवेदन करें" : "Apply Now"}
                </button>
              )}
              <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                {language === "hi" ? "विवरण देखें" : "View Details"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
