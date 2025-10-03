"use client";

import React from "react";
import {
  MessageSquare,
  IndianRupee,
  Users,
  TrendingUp,
  Star,
  Clock,
  Crown,
  Award,
  BookOpen,
} from "lucide-react";

export default function Community({ language }) {
  const forumTopics = [
    {
      title:
        language === "hi"
          ? "PM इंटरव्यू की तैयारी कैसे करें?"
          : "How to prepare for PM interviews?",
      author: "Rahul Sharma",
      replies: 45,
      lastActivity: "2h ago",
      category: language === "hi" ? "इंटरव्यू" : "Interview",
      isPopular: true,
    },
    {
      title:
        language === "hi"
          ? "Google में प्रोडक्ट मैनेजर की भूमिका"
          : "Product Manager role at Google",
      author: "Priya Patel",
      replies: 32,
      lastActivity: "5h ago",
      category: language === "hi" ? "अनुभव" : "Experience",
      isPopular: false,
    },
    {
      title:
        language === "hi"
          ? "डेटा एनालिटिक्स स्किल्स कैसे बढ़ाएं?"
          : "How to improve data analytics skills?",
      author: "Arjun Mehra",
      replies: 28,
      lastActivity: "1d ago",
      category: language === "hi" ? "स्किल्स" : "Skills",
      isPopular: true,
    },
    {
      title:
        language === "hi"
          ? "स्टार्टअप vs बड़ी कंपनी में PM"
          : "PM at Startup vs Big Company",
      author: "Kavya Singh",
      replies: 67,
      lastActivity: "3h ago",
      category: language === "hi" ? "करियर" : "Career",
      isPopular: false,
    },
  ];

  const skillMarketplace = [
    {
      skill: language === "hi" ? "वायरफ्रेम डिज़ाइन" : "Wireframe Design",
      provider: "Ankit Kumar",
      rating: 4.9,
      reviews: 23,
      price: "₹500/hour",
      category: "Design",
      credits: 50,
    },
    {
      skill: language === "hi" ? "डेटा एनालिसिस" : "Data Analysis",
      provider: "Shreya Jain",
      rating: 4.8,
      reviews: 31,
      price: "₹800/hour",
      category: "Analytics",
      credits: 80,
    },
    {
      skill: language === "hi" ? "मार्केट रिसर्च" : "Market Research",
      provider: "Rajesh Gupta",
      rating: 4.7,
      reviews: 18,
      price: "₹600/hour",
      category: "Research",
      credits: 60,
    },
    {
      skill: language === "hi" ? "प्रोडक्ट स्ट्रैटेजी" : "Product Strategy",
      provider: "Nikita Agarwal",
      rating: 4.9,
      reviews: 45,
      price: "₹1000/hour",
      category: "Strategy",
      credits: 100,
    },
  ];

  const popularGroups = [
    {
      name: language === "hi" ? "PM एस्पिरेंट्स इंडिया" : "PM Aspirants India",
      members: 2450,
      posts: 850,
      category: language === "hi" ? "सामान्य" : "General",
      description:
        language === "hi"
          ? "भारतीय PM उम्मीदवारों का सबसे बड़ा ग्रुप"
          : "Largest group of Indian PM aspirants",
    },
    {
      name: language === "hi" ? "टेक PM कम्युनिटी" : "Tech PM Community",
      members: 1890,
      posts: 620,
      category: language === "hi" ? "तकनीकी" : "Technical",
      description:
        language === "hi"
          ? "तकनीकी प्रोडक्ट मैनेजमेंट पर चर्चा"
          : "Technical product management discussions",
    },
    {
      name: language === "hi" ? "स्टार्टअप PM नेटवर्क" : "Startup PM Network",
      members: 1250,
      posts: 420,
      category: language === "hi" ? "स्टार्टअप" : "Startup",
      description:
        language === "hi"
          ? "स्टार्टअप में PM अनुभव साझा करें"
          : "Share PM experiences in startups",
    },
    {
      name: language === "hi" ? "फ्रेशर PM हेल्प" : "Fresher PM Help",
      members: 1650,
      posts: 750,
      category: language === "hi" ? "शुरुआती" : "Beginner",
      description:
        language === "hi"
          ? "नए PM उम्मीदवारों के लिए मदद"
          : "Help for new PM candidates",
    },
  ];

  const creditStats = {
    earned: 1250,
    spent: 800,
    available: 450,
    thisMonth: 200,
  };

  const leaderboard = [
    {
      name: "Diya Sharma",
      credits: 1250,
      rank: 1,
      badge: "Expert Contributor",
      avatar: "D",
    },
    {
      name: "Rohit Verma",
      credits: 1180,
      rank: 2,
      badge: "Knowledge Sharer",
      avatar: "R",
    },
    {
      name: "Priya Singh",
      credits: 1050,
      rank: 3,
      badge: "Active Helper",
      avatar: "P",
    },
    {
      name: "Amit Kumar",
      credits: 980,
      rank: 4,
      badge: "Regular Contributor",
      avatar: "A",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === "hi" ? "समुदाय" : "Community"}
        </h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            {language === "hi" ? "नया टॉपिक" : "New Topic"}
          </button>
          <button className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors">
            {language === "hi" ? "ग्रुप ज्वाइन करें" : "Join Group"}
          </button>
        </div>
      </div>

      {/* Credit System Overview */}
      <div className="bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] rounded-xl p-6 text-white">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <IndianRupee className="h-5 w-5" />
          {language === "hi" ? "क्रेडिट सिस्टम" : "Credit System"}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">₹{creditStats.earned}</p>
            <p className="text-sm opacity-90">
              {language === "hi" ? "कमाया गया" : "Earned"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">₹{creditStats.spent}</p>
            <p className="text-sm opacity-90">
              {language === "hi" ? "खर्च किया" : "Spent"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">₹{creditStats.available}</p>
            <p className="text-sm opacity-90">
              {language === "hi" ? "उपलब्ध" : "Available"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">₹{creditStats.thisMonth}</p>
            <p className="text-sm opacity-90">
              {language === "hi" ? "इस महीने" : "This Month"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Discussion Forum */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "चर्चा फ़ोरम" : "Discussion Forum"}
          </h3>
          <div className="space-y-4">
            {forumTopics.map((topic, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {topic.isPopular && (
                      <TrendingUp className="h-4 w-4 text-[#FF6B35]" />
                    )}
                    <h4 className="font-medium text-gray-900 flex-1">
                      {topic.title}
                    </h4>
                  </div>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                    {topic.category}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>by {topic.author}</span>
                  <div className="flex items-center gap-4">
                    <span>
                      {topic.replies} {language === "hi" ? "जवाब" : "replies"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {topic.lastActivity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Groups */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-[#FF6B35]" />
            {language === "hi" ? "लोकप्रिय ग्रुप्स" : "Popular Groups"}
          </h3>
          <div className="space-y-4">
            {popularGroups.map((group, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <h4 className="font-medium text-gray-900 mb-2">{group.name}</h4>
                <p className="text-sm text-gray-600 mb-3">
                  {group.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3 text-gray-500">
                    <span>
                      {group.members} {language === "hi" ? "सदस्य" : "members"}
                    </span>
                    <span>
                      {group.posts} {language === "hi" ? "पोस्ट" : "posts"}
                    </span>
                  </div>
                  <button className="px-3 py-1 bg-[#FF6B35] text-white rounded text-xs hover:bg-[#E55A2B]">
                    {language === "hi" ? "ज्वाइन" : "Join"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Sharing Marketplace */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi"
            ? "स्किल शेयरिंग मार्केटप्लेस"
            : "Skill Sharing Marketplace"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillMarketplace.map((skill, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{skill.skill}</h4>
                <span className="px-2 py-1 bg-orange-100 text-[#FF6B35] rounded-full text-xs">
                  {skill.credits} credits
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">by {skill.provider}</p>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{skill.rating}</span>
                </div>
                <span className="text-sm text-gray-500">
                  ({skill.reviews} reviews)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#FF6B35]">
                  {skill.price}
                </span>
                <button className="px-3 py-1 bg-[#FF6B35] text-white rounded text-sm hover:bg-[#E55A2B]">
                  {language === "hi" ? "बुक करें" : "Book"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Award className="h-5 w-5 text-[#FF6B35]" />
          {language === "hi" ? "टॉप कंट्रिब्यूटर्स" : "Top Contributors"}
        </h3>
        <div className="space-y-4">
          {leaderboard.map((user, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-white ${
                    user.rank === 1
                      ? "bg-yellow-500"
                      : user.rank === 2
                        ? "bg-gray-400"
                        : user.rank === 3
                          ? "bg-amber-600"
                          : "bg-gray-500"
                  }`}
                >
                  {user.rank === 1 && <Crown className="h-4 w-4" />}
                  {user.rank !== 1 && user.rank}
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {user.avatar}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-gray-900">{user.name}</h4>
                  {user.rank === 1 && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                      {user.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{user.badge}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[#FF6B35]">₹{user.credits}</p>
                <p className="text-xs text-gray-500">
                  {language === "hi" ? "क्रेडिट्स" : "credits"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
