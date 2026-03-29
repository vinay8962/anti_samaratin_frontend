import React from "react";
import HeroSection from "../components/HeroSection";
import MatchCard from "../components/MatchCard";
import { Calendar, CheckCircle, Radio } from "lucide-react";
import Header from "../components/Header";

// ✅ Your Data (JS version - removed TS "as const")
const liveMatches = [
  {
    id: "1",
    status: "live",
    tournament: "ICC World Cup 2026",
    venue: "Lord's Cricket Ground, London",
    team1: { name: "India", flag: "🇮🇳", score: "287/4", overs: "42.3" },
    team2: { name: "Australia", flag: "🇦🇺", score: "Target: 320" },
    summary: "India need 33 runs from 45 balls",
  },
  {
    id: "2",
    status: "live",
    tournament: "IPL 2026",
    venue: "Wankhede Stadium, Mumbai",
    team1: {
      name: "Mumbai Indians",
      flag: "🏏",
      score: "178/6",
      overs: "18.2",
    },
    team2: {
      name: "Chennai Super Kings",
      flag: "🏏",
      score: "165/8",
      overs: "20.0",
    },
    summary: "MI need 14 runs from 10 balls",
  },
  {
    id: "3",
    status: "live",
    tournament: "The Ashes 2026",
    venue: "MCG, Melbourne",
    team1: { name: "England", flag: "🏴", score: "342/7", overs: "87.0" },
    team2: { name: "Australia", flag: "🇦🇺", score: "298", overs: "82.4" },
    summary: "England lead by 44 runs, Day 3",
  },
];

const recentMatches = [
  {
    status: "completed",
    tournament: "T20 World Cup Qualifier",
    venue: "Dubai International Stadium",
    team1: { name: "Pakistan", flag: "🇵🇰", score: "185/5", overs: "20.0" },
    team2: { name: "New Zealand", flag: "🇳🇿", score: "172/9", overs: "20.0" },
    summary: "Pakistan won by 13 runs",
  },
  {
    status: "completed",
    tournament: "ODI Series",
    venue: "Newlands, Cape Town",
    team1: { name: "South Africa", flag: "🇿🇦", score: "310/6", overs: "50.0" },
    team2: { name: "West Indies", flag: "🌴", score: "275/10", overs: "47.3" },
    summary: "South Africa won by 35 runs",
  },
];

const upcomingMatches = [
  {
    status: "upcoming",
    tournament: "Asia Cup 2026",
    venue: "R. Premadasa Stadium, Colombo",
    team1: { name: "Sri Lanka", flag: "🇱🇰" },
    team2: { name: "Bangladesh", flag: "🇧🇩" },
    summary: "Starts at 2:30 PM IST",
  },
];

const Home = () => {
  return (
    <>
      <Header />
      <div className="w-full">
        {/* Hero */}
        <HeroSection />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-6 space-y-10">
          {/* 🔴 LIVE MATCHES */}
          <div>
            <h2 className="text-xl font-bold mb-4 text-red-600 flex items-center gap-2">
              {" "}
              <Radio />
              Live Matches
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {liveMatches.map((match) => (
                <MatchCard key={match.id} {...match} />
              ))}
            </div>
          </div>

          {/* ✅ RECENT RESULTS */}
          <div>
            <h2 className="text-xl font-bold mb-4 text-green-600 flex items-center gap-2">
              <CheckCircle /> Recent Results
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentMatches.map((match, index) => (
                <MatchCard key={index} {...match} />
              ))}
            </div>
          </div>

          {/* ⏳ UPCOMING MATCHES */}
          <div>
            <h2 className="text-xl font-bold mb-4 text-blue-600 flex items-center gap-2">
              <Calendar /> Upcoming Matches
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcomingMatches.map((match, index) => (
                <MatchCard key={index} {...match} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
