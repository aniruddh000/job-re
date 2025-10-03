"use client";

import React from "react";
import { Trophy, Target, Star, ChevronRight } from "lucide-react";

// Self Assessment Component
export default function SelfAssessment({ language }) {
  const assessmentCategories = [
    {
      title: language === "hi" ? "तकनीकी स्किल्स" : "Technical Skills",
      progress: 85,
      status: "completed",
      questions: 25,
      lastTaken: "2 days ago",
    },
    {
      title: language === "hi" ? "व्यवहारिक प्रश्न" : "Behavioral Questions",
      progress: 70,
      status: "in-progress",
      questions: 20,
      lastTaken: "5 days ago",
    },
    {
      title: language === "hi" ? "उद्योग ज्ञान" : "Industry Knowledge",
      progress: 92,
      status: "completed",
      questions: 30,
      lastTaken: "1 week ago",
    },
    {
      title: language === "hi" ? "नेतृत्व कौशल" : "Leadership Skills",
      progress: 0,
      status: "not-started",
      questions: 15,
      lastTaken: "Never",
    },
  ];

  const strengths = [
    language === "hi" ? "डेटा विश्लेषण" : "Data Analysis",
    language === "hi" ? "रणनीतिक सोच" : "Strategic Thinking",
    language === "hi" ? "टीम वर्क" : "Team Collaboration",
    language === "hi" ? "समस्या समाधान" : "Problem Solving",
  ];

  const improvements = [
    language === "hi" ? "प्रस्तुति कौशल" : "Presentation Skills",
    language === "hi" ? "तकनीकी लेखन" : "Technical Writing",
    language === "hi" ? "प्राथमिकता निर्धारण" : "Prioritization",
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi" ? "स्व-मूल्यांकन" : "Self Assessment"}
        </h2>
        <button className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
          {language === "hi" ? "नया मूल्यांकन" : "New Assessment"}
        </button>
      </div>

      {/* Assessment Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assessmentCategories.map((category, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{category.title}</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  category.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : category.status === "in-progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                {category.status === "completed"
                  ? language === "hi"
                    ? "पूर्ण"
                    : "Completed"
                  : category.status === "in-progress"
                    ? language === "hi"
                      ? "प्रगति में"
                      : "In Progress"
                    : language === "hi"
                      ? "शुरू नहीं"
                      : "Not Started"}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">
                  {language === "hi" ? "प्रगति" : "Progress"}
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {category.progress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-[#FF6B35] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${category.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                {category.questions} {language === "hi" ? "प्रश्न" : "questions"}
              </span>
              <span>
                {language === "hi" ? "अंतिम बार:" : "Last taken:"}{" "}
                {category.lastTaken}
              </span>
            </div>

            <button className="w-full mt-4 py-2 px-4 border border-[#FF6B35] text-[#FF6B35] rounded-lg hover:bg-orange-50 transition-colors">
              {category.status === "not-started"
                ? language === "hi"
                  ? "शुरू करें"
                  : "Start"
                : language === "hi"
                  ? "जारी रखें"
                  : "Continue"}
            </button>
          </div>
        ))}
      </div>

      {/* Strengths and Improvements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "आपकी मजबूतियां" : "Your Strengths"}
          </h3>
          <div className="space-y-3">
            {strengths.map((strength, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-green-50"
              >
                <Star className="h-4 w-4 text-green-600" />
                <span className="text-gray-700">{strength}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "सुधार के क्षेत्र" : "Areas for Improvement"}
          </h3>
          <div className="space-y-3">
            {improvements.map((improvement, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-orange-50"
              >
                <ChevronRight className="h-4 w-4 text-[#FF6B35]" />
                <span className="text-gray-700">{improvement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
