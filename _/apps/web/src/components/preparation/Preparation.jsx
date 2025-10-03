"use client";

import React from "react";
import {
  BookOpen,
  Play,
  Download,
  Trophy,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";

export default function Preparation({ language }) {
  const learningPaths = [
    {
      title: language === "hi" ? "PM फंडामेंटल्स" : "PM Fundamentals",
      progress: 75,
      totalLessons: 20,
      completedLessons: 15,
      estimatedTime: "8 hours",
      difficulty: "Beginner",
      description:
        language === "hi"
          ? "प्रोडक्ट मैनेजमेंट की बुनियादी बातें सीखें"
          : "Learn the basics of product management",
    },
    {
      title:
        language === "hi" ? "डेटा एनालिटिक्स फॉर PMs" : "Data Analytics for PMs",
      progress: 40,
      totalLessons: 15,
      completedLessons: 6,
      estimatedTime: "6 hours",
      difficulty: "Intermediate",
      description:
        language === "hi"
          ? "डेटा के साथ बेहतर निर्णय लेना सीखें"
          : "Learn to make better decisions with data",
    },
    {
      title:
        language === "hi" ? "यूजर रिसर्च मास्टरक्लास" : "User Research Masterclass",
      progress: 0,
      totalLessons: 12,
      completedLessons: 0,
      estimatedTime: "5 hours",
      difficulty: "Advanced",
      description:
        language === "hi"
          ? "प्रभावी यूजर रिसर्च तकनीकें"
          : "Effective user research techniques",
    },
  ];

  const resources = [
    {
      type: "pdf",
      title: language === "hi" ? "PM इंटरव्यू गाइड" : "PM Interview Guide",
      description:
        language === "hi"
          ? "संपूर्ण इंटरव्यू तैयारी गाइड"
          : "Complete interview preparation guide",
      downloads: 1250,
      rating: 4.8,
    },
    {
      type: "video",
      title:
        language === "hi" ? "प्रोडक्ट लॉन्च केस स्टडी" : "Product Launch Case Study",
      description:
        language === "hi"
          ? "Google Pay लॉन्च की केस स्टडी"
          : "Google Pay launch case study",
      downloads: 890,
      rating: 4.9,
    },
    {
      type: "practice",
      title: language === "hi" ? "मॉक इंटरव्यू प्रैक्टिस" : "Mock Interview Practice",
      description:
        language === "hi" ? "50+ प्रैक्टिस प्रश्न" : "50+ practice questions",
      downloads: 2100,
      rating: 4.7,
    },
    {
      type: "template",
      title: language === "hi" ? "PRD टेम्प्लेट" : "PRD Template",
      description:
        language === "hi" ? "प्रोफेशनल PRD टेम्प्लेट" : "Professional PRD template",
      downloads: 750,
      rating: 4.6,
    },
  ];

  const achievements = [
    {
      title: language === "hi" ? "PM बेसिक्स मास्टर" : "PM Basics Master",
      icon: Trophy,
      completed: true,
      date: "2 weeks ago",
    },
    {
      title: language === "hi" ? "डेटा एक्सपर्ट" : "Data Expert",
      icon: Star,
      completed: false,
      progress: 60,
    },
    {
      title: language === "hi" ? "इंटरव्यू चैंपियन" : "Interview Champion",
      icon: CheckCircle,
      completed: false,
      progress: 30,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi" ? "तैयारी संसाधन" : "Preparation Resources"}
        </h2>
        <button className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
          {language === "hi" ? "नया कोर्स खोजें" : "Explore New Courses"}
        </button>
      </div>

      {/* Learning Paths */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "लर्निंग पाथ" : "Learning Paths"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {learningPaths.map((path, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{path.title}</h4>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    path.difficulty === "Beginner"
                      ? "bg-green-100 text-green-700"
                      : path.difficulty === "Intermediate"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {path.difficulty}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4">{path.description}</p>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {language === "hi" ? "प्रगति:" : "Progress:"}
                  </span>
                  <span className="font-medium">{path.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#FF6B35] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${path.progress}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>
                    {path.completedLessons}/{path.totalLessons}{" "}
                    {language === "hi" ? "पाठ" : "lessons"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {path.estimatedTime}
                  </span>
                </div>
              </div>

              <button className="w-full mt-4 py-2 px-4 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors flex items-center justify-center gap-2">
                {path.progress > 0 ? (
                  <>
                    <Play className="h-4 w-4" />
                    {language === "hi" ? "जारी रखें" : "Continue"}
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    {language === "hi" ? "शुरू करें" : "Start"}
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Resource Library */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Download className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "रिसोर्स लाइब्रेरी" : "Resource Library"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div
                className={`p-3 rounded-lg ${
                  resource.type === "pdf"
                    ? "bg-red-50 text-red-600"
                    : resource.type === "video"
                      ? "bg-blue-50 text-blue-600"
                      : resource.type === "practice"
                        ? "bg-green-50 text-green-600"
                        : "bg-purple-50 text-purple-600"
                }`}
              >
                {resource.type === "pdf" && <BookOpen className="h-5 w-5" />}
                {resource.type === "video" && <Play className="h-5 w-5" />}
                {resource.type === "practice" && (
                  <CheckCircle className="h-5 w-5" />
                )}
                {resource.type === "template" && (
                  <Download className="h-5 w-5" />
                )}
              </div>

              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{resource.title}</h4>
                <p className="text-sm text-gray-600">{resource.description}</p>
                <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                  <span>
                    {resource.downloads}{" "}
                    {language === "hi" ? "डाउनलोड" : "downloads"}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{resource.rating}</span>
                  </div>
                </div>
              </div>

              <button className="px-4 py-2 border border-[#FF6B35] text-[#FF6B35] rounded-lg hover:bg-orange-50 transition-colors">
                {language === "hi" ? "डाउनलोड" : "Download"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "उपलब्धियां" : "Achievements"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 ${
                achievement.completed
                  ? "border-green-200 bg-green-50"
                  : "border-gray-200 bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <achievement.icon
                  className={`h-6 w-6 ${
                    achievement.completed ? "text-green-600" : "text-gray-400"
                  }`}
                />
                <h4 className="font-medium text-gray-900">
                  {achievement.title}
                </h4>
              </div>

              {achievement.completed ? (
                <p className="text-sm text-green-600">
                  {language === "hi" ? "पूर्ण:" : "Completed:"} {achievement.date}
                </p>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {language === "hi" ? "प्रगति:" : "Progress:"}
                    </span>
                    <span className="font-medium">{achievement.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#FF6B35] h-2 rounded-full transition-all duration-300"
                      style={{ width: `${achievement.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
