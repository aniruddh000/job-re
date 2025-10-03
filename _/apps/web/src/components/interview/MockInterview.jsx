"use client";

import React from "react";
import { Play, BarChart3 } from "lucide-react";

// Mock Interview Component
export default function MockInterview({ language }) {
  const interviewTypes = [
    {
      type: "behavioral",
      title: language === "hi" ? "व्यवहारिक इंटरव्यू" : "Behavioral Interview",
      duration: "30 mins",
      difficulty: "Medium",
      questions: 10,
      description:
        language === "hi"
          ? "STAR विधि और व्यवहारिक प्रश्न"
          : "STAR method and behavioral questions",
    },
    {
      type: "technical",
      title: language === "hi" ? "तकनीकी इंटरव्यू" : "Technical Interview",
      duration: "45 mins",
      difficulty: "Hard",
      questions: 15,
      description:
        language === "hi"
          ? "प्रोडक्ट डिज़ाइन और तकनीकी सवाल"
          : "Product design and technical questions",
    },
    {
      type: "case-study",
      title: language === "hi" ? "केस स्टडी" : "Case Study",
      duration: "60 mins",
      difficulty: "Hard",
      questions: 5,
      description:
        language === "hi"
          ? "व्यापारिक समस्या समाधान"
          : "Business problem solving",
    },
    {
      type: "leadership",
      title: language === "hi" ? "नेतृत्व इंटरव्यू" : "Leadership Interview",
      duration: "30 mins",
      difficulty: "Medium",
      questions: 8,
      description:
        language === "hi"
          ? "टीम प्रबंधन और नेतृत्व"
          : "Team management and leadership",
    },
  ];

  const pastInterviews = [
    {
      company: "Google",
      type: language === "hi" ? "तकनीकी" : "Technical",
      score: 88,
      date: "2 days ago",
      feedback:
        language === "hi"
          ? "उत्कृष्ट समस्या समाधान कौशल"
          : "Excellent problem-solving skills",
    },
    {
      company: "Microsoft",
      type: language === "hi" ? "व्यवहारिक" : "Behavioral",
      score: 92,
      date: "1 week ago",
      feedback:
        language === "hi" ? "मजबूत संचार कौशल" : "Strong communication skills",
    },
    {
      company: "Amazon",
      type: language === "hi" ? "केस स्टडी" : "Case Study",
      score: 85,
      date: "2 weeks ago",
      feedback:
        language === "hi" ? "अच्छी रणनीतिक सोच" : "Good strategic thinking",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi" ? "मॉक इंटरव्यू" : "Mock Interview"}
        </h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            {language === "hi" ? "इतिहास देखें" : "View History"}
          </button>
          <button className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
            {language === "hi" ? "नया इंटरव्यू" : "New Interview"}
          </button>
        </div>
      </div>

      {/* Interview Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {interviewTypes.map((interview, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{interview.title}</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  interview.difficulty === "Easy"
                    ? "bg-green-100 text-green-700"
                    : interview.difficulty === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {interview.difficulty}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              {interview.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <span className="text-gray-500">
                  {language === "hi" ? "अवधि:" : "Duration:"}
                </span>
                <p className="font-medium">{interview.duration}</p>
              </div>
              <div>
                <span className="text-gray-500">
                  {language === "hi" ? "प्रश्न:" : "Questions:"}
                </span>
                <p className="font-medium">{interview.questions}</p>
              </div>
            </div>

            <button className="w-full py-2 px-4 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors flex items-center justify-center gap-2">
              <Play className="h-4 w-4" />
              {language === "hi" ? "शुरू करें" : "Start Interview"}
            </button>
          </div>
        ))}
      </div>

      {/* Past Interviews */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "पिछले इंटरव्यू" : "Past Interviews"}
        </h3>
        <div className="space-y-4">
          {pastInterviews.map((interview, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {interview.company[0]}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-gray-900">
                    {interview.company}
                  </h4>
                  <span className="text-sm text-gray-500">
                    • {interview.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{interview.feedback}</p>
                <p className="text-xs text-gray-500 mt-1">{interview.date}</p>
              </div>
              <div className="text-right">
                <div
                  className={`text-lg font-bold ${
                    interview.score >= 90
                      ? "text-green-600"
                      : interview.score >= 80
                        ? "text-yellow-600"
                        : "text-red-600"
                  }`}
                >
                  {interview.score}%
                </div>
                <p className="text-xs text-gray-500">
                  {language === "hi" ? "स्कोर" : "Score"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
