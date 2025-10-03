"use client";

import React, { useState } from "react";
import {
  User,
  Edit3,
  Mail,
  MapPin,
  Trophy,
  Star,
  BookOpen,
  Calendar,
  Briefcase,
  Clock,
  Award,
  Target,
} from "lucide-react";

export default function Profile({ language }) {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "Diya Sharma",
    email: "diya.sharma@email.com",
    location: "Mumbai, India",
    phone: "+91 98765 43210",
    experience: "2 years",
    education: "MBA from IIM Ahmedabad",
    currentRole: "Associate Product Manager",
    company: "Flipkart",
  });

  const skills = [
    {
      name: language === "hi" ? "प्रोडक्ट स्ट्रैटेजी" : "Product Strategy",
      level: 85,
      category: "Core PM Skills",
    },
    {
      name: language === "hi" ? "डेटा एनालिटिक्स" : "Data Analytics",
      level: 92,
      category: "Technical Skills",
    },
    {
      name: language === "hi" ? "यूजर रिसर्च" : "User Research",
      level: 78,
      category: "Research Skills",
    },
    {
      name: language === "hi" ? "मार्केट रिसर्च" : "Market Research",
      level: 80,
      category: "Research Skills",
    },
    {
      name: language === "hi" ? "एजाइल मैनेजमेंट" : "Agile Management",
      level: 75,
      category: "Management Skills",
    },
    {
      name: language === "hi" ? "टेक्निकल राइटिंग" : "Technical Writing",
      level: 70,
      category: "Communication Skills",
    },
  ];

  const achievements = [
    {
      title:
        language === "hi" ? "PM सर्टिफिकेशन कम्प्लीट" : "PM Certification Complete",
      description:
        language === "hi"
          ? "प्रोडक्ट मैनेजमेंट सर्टिफिकेशन पूरा किया"
          : "Completed Product Management Certification",
      date: "Nov 2024",
      icon: Trophy,
      color: "text-yellow-600",
    },
    {
      title: language === "hi" ? "टॉप इंटरव्यू स्कोर" : "Top Interview Score",
      description:
        language === "hi"
          ? "Google मॉक इंटरव्यू में 95% स्कोर"
          : "95% score in Google mock interview",
      date: "Oct 2024",
      icon: Star,
      color: "text-blue-600",
    },
    {
      title: language === "hi" ? "कम्युनिटी कंट्रिब्यूटर" : "Community Contributor",
      description:
        language === "hi"
          ? "50+ लोगों की मदद की"
          : "Helped 50+ people in community",
      date: "Sep 2024",
      icon: Award,
      color: "text-green-600",
    },
    {
      title: language === "hi" ? "लर्निंग स्ट्रीक" : "Learning Streak",
      description:
        language === "hi"
          ? "30 दिन लगातार सीखा"
          : "30 days continuous learning",
      date: "Aug 2024",
      icon: BookOpen,
      color: "text-purple-600",
    },
  ];

  const learningProgress = [
    {
      course: language === "hi" ? "PM फंडामेंटल्स" : "PM Fundamentals",
      progress: 100,
      completedDate: "15 Oct 2024",
      certificate: true,
    },
    {
      course:
        language === "hi" ? "डेटा एनालिटिक्स फॉर PMs" : "Data Analytics for PMs",
      progress: 75,
      completedDate: null,
      certificate: false,
    },
    {
      course:
        language === "hi"
          ? "एडवांस्ड प्रोडक्ट स्ट्रैटेजी"
          : "Advanced Product Strategy",
      progress: 45,
      completedDate: null,
      certificate: false,
    },
    {
      course:
        language === "hi" ? "यूजर रिसर्च मास्टरक्लास" : "User Research Masterclass",
      progress: 0,
      completedDate: null,
      certificate: false,
    },
  ];

  const interests = [
    language === "hi" ? "FinTech" : "FinTech",
    language === "hi" ? "AI/ML Products" : "AI/ML Products",
    language === "hi" ? "E-commerce" : "E-commerce",
    language === "hi" ? "SaaS" : "SaaS",
    language === "hi" ? "Mobile Apps" : "Mobile Apps",
    language === "hi" ? "Data Analytics" : "Data Analytics",
  ];

  const handleInputChange = (field, value) => {
    setUserInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi" ? "प्रोफ़ाइल" : "Profile"}
        </h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors flex items-center gap-2"
        >
          <Edit3 className="h-4 w-4" />
          {isEditing
            ? language === "hi"
              ? "सेव करें"
              : "Save"
            : language === "hi"
              ? "एडिट करें"
              : "Edit"}
        </button>
      </div>

      {/* Profile Header */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] rounded-full flex items-center justify-center text-white text-3xl font-bold">
            D
          </div>
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500 mb-1 block">
                  {language === "hi" ? "नाम" : "Full Name"}
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={userInfo.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B35] outline-none"
                  />
                ) : (
                  <p className="font-semibold text-gray-900">{userInfo.name}</p>
                )}
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">
                  {language === "hi" ? "ईमेल" : "Email"}
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={userInfo.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B35] outline-none"
                  />
                ) : (
                  <p className="text-gray-700 flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    {userInfo.email}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">
                  {language === "hi" ? "स्थान" : "Location"}
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={userInfo.location}
                    onChange={(e) =>
                      handleInputChange("location", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B35] outline-none"
                  />
                ) : (
                  <p className="text-gray-700 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    {userInfo.location}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">
                  {language === "hi" ? "वर्तमान भूमिका" : "Current Role"}
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={userInfo.currentRole}
                    onChange={(e) =>
                      handleInputChange("currentRole", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B35] outline-none"
                  />
                ) : (
                  <p className="text-gray-700 flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-gray-400" />
                    {userInfo.currentRole} at {userInfo.company}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Interests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "स्किल्स" : "Skills"}
          </h3>
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">
                    {skill.name}
                  </span>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#FF6B35] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-500">{skill.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "रुचियां" : "Interests"}
          </h3>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-orange-100 text-[#FF6B35] rounded-full text-sm font-medium"
              >
                {interest}
              </span>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-[#FF6B35]">7</p>
              <p className="text-sm text-gray-600">
                {language === "hi" ? "मॉक इंटरव्यू" : "Mock Interviews"}
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-[#FF6B35]">12</p>
              <p className="text-sm text-gray-600">
                {language === "hi" ? "आवेदन भेजे" : "Applications"}
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-[#FF6B35]">₹1,250</p>
              <p className="text-sm text-gray-600">
                {language === "hi" ? "क्रेडिट्स" : "Credits"}
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-[#FF6B35]">85%</p>
              <p className="text-sm text-gray-600">
                {language === "hi" ? "औसत स्कोर" : "Avg Score"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "उपलब्धियां" : "Achievements"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"
            >
              <div className={`p-2 rounded-lg bg-gray-50 ${achievement.color}`}>
                <achievement.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">
                  {achievement.title}
                </h4>
                <p className="text-sm text-gray-600 mb-2">
                  {achievement.description}
                </p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {achievement.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Progress */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "लर्निंग प्रोग्रेस" : "Learning Progress"}
        </h3>
        <div className="space-y-4">
          {learningProgress.map((course, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{course.course}</h4>
                <div className="flex items-center gap-2">
                  {course.certificate && (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                      {language === "hi" ? "सर्टिफाइड" : "Certified"}
                    </span>
                  )}
                  <span className="text-sm font-medium text-gray-600">
                    {course.progress}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    course.progress === 100 ? "bg-green-500" : "bg-[#FF6B35]"
                  }`}
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
              {course.completedDate && (
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {language === "hi" ? "पूरा किया:" : "Completed:"}{" "}
                  {course.completedDate}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
