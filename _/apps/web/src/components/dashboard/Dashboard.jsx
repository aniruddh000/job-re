"use client";

import React from "react";
import {
  ClipboardCheck,
  Video,
  Briefcase,
  BookOpen,
  IndianRupee,
  Clock,
  Target,
  ChevronRight,
  MoreVertical,
} from "lucide-react";

// Dashboard Component
export default function Dashboard({ language }) {
  const stats = [
    {
      icon: ClipboardCheck,
      label: language === "hi" ? "मूल्यांकन स्कोर" : "Assessment Score",
      value: "85%",
      change: "+5%",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Video,
      label: language === "hi" ? "मॉक इंटरव्यू" : "Mock Interviews",
      value: "7",
      change: "+2",
      color: "bg-green-50 text-green-600",
    },
    {
      icon: Briefcase,
      label: language === "hi" ? "आवेदन" : "Applications",
      value: "12",
      change: "+3",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: IndianRupee,
      label: language === "hi" ? "क्रेडिट्स" : "Credits",
      value: "₹1,250",
      change: "+₹200",
      color: "bg-orange-50 text-orange-600",
    },
  ];

  const recentActivities = [
    {
      type: "assessment",
      text:
        language === "hi"
          ? "तकनीकी मूल्यांकन पूरा किया"
          : "Completed Technical Assessment",
      time: "2h ago",
      score: "92%",
    },
    {
      type: "interview",
      text:
        language === "hi"
          ? "Google के साथ मॉक इंटरव्यू"
          : "Mock Interview with Google",
      time: "1d ago",
      score: "88%",
    },
    {
      type: "application",
      text:
        language === "hi"
          ? "Microsoft इंटर्नशिप के लिए आवेदन"
          : "Applied to Microsoft Internship",
      time: "2d ago",
      score: "95% match",
    },
    {
      type: "resource",
      text:
        language === "hi"
          ? "PM फंडामेंटल्स कोर्स शुरू किया"
          : "Started PM Fundamentals Course",
      time: "3d ago",
      score: "25% complete",
    },
  ];

  const recommendations = [
    {
      title:
        language === "hi"
          ? "बेहतर प्रदर्शन के लिए सुझाव"
          : "Recommendations to Improve",
      items: [
        language === "hi"
          ? "डेटा एनालिटिक्स स्किल बढ़ाएं"
          : "Improve Data Analytics Skills",
        language === "hi" ? "अधिक मॉक इंटरव्यू लें" : "Take more Mock Interviews",
        language === "hi"
          ? "पोर्टफोलियो प्रोजेक्ट बनाएं"
          : "Build Portfolio Projects",
      ],
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Message */}
      <div className="bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">
          {language === "hi"
            ? "नमस्ते, दिया शर्मा!"
            : "Welcome back, Diya Sharma!"}
        </h2>
        <p className="opacity-90">
          {language === "hi"
            ? "आज आपके पास 3 नए अवसर और 2 इंटरव्यू अनुरोध हैं।"
            : "You have 3 new opportunities and 2 interview requests today."}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <MoreVertical className="h-5 w-5 text-gray-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-green-600 mt-1">
                {stat.change} from last month
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "हाल की गतिविधि" : "Recent Activity"}
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50"
              >
                <div
                  className={`p-2 rounded-lg ${
                    activity.type === "assessment"
                      ? "bg-blue-50 text-blue-600"
                      : activity.type === "interview"
                        ? "bg-green-50 text-green-600"
                        : activity.type === "application"
                          ? "bg-purple-50 text-purple-600"
                          : "bg-orange-50 text-orange-600"
                  }`}
                >
                  {activity.type === "assessment" && (
                    <ClipboardCheck className="h-4 w-4" />
                  )}
                  {activity.type === "interview" && (
                    <Video className="h-4 w-4" />
                  )}
                  {activity.type === "application" && (
                    <Briefcase className="h-4 w-4" />
                  )}
                  {activity.type === "resource" && (
                    <BookOpen className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.text}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
                <div className="text-sm font-medium text-[#FF6B35]">
                  {activity.score}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "AI सुझाव" : "AI Recommendations"}
          </h3>
          <div className="space-y-4">
            {recommendations[0].items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-orange-50"
              >
                <ChevronRight className="h-4 w-4 text-[#FF6B35]" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-6 space-y-2">
            <h4 className="font-medium text-gray-900 mb-2">
              {language === "hi" ? "त्वरित कार्य" : "Quick Actions"}
            </h4>
            <button className="w-full py-2 px-4 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
              {language === "hi" ? "नया मूल्यांकन शुरू करें" : "Start New Assessment"}
            </button>
            <button className="w-full py-2 px-4 border border-[#FF6B35] text-[#FF6B35] rounded-lg hover:bg-orange-50 transition-colors">
              {language === "hi" ? "मॉक इंटरव्यू बुक करें" : "Book Mock Interview"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
