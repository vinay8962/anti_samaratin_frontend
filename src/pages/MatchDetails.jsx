import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Radio, MapPin, Trophy } from "lucide-react";
import { useState } from "react";
import ScorecardTab from "../components/ScorecardTab";
import Observations from "../components/Observations";
import Header from "../components/Header";

const matchesData = [
  {
    id: "1",
    status: "live",
    tournament: "ICC World Cup 2026",
    venue: "Lord's Cricket Ground, London",
    matchType: "ODI - Match 23",
    team1: {
      name: "India",
      flag: "🇮🇳",
      score: "287/4",
      overs: "42.3",
      runRate: "6.75",
      batting: [
        {
          name: "Rohit Sharma",
          runs: 78,
          balls: 82,
          fours: 8,
          sixes: 3,
          sr: 95.12,
          isOut: true,
          dismissal: "c Smith b Starc",
        },
        {
          name: "Shubman Gill",
          runs: 12,
          balls: 18,
          fours: 1,
          sixes: 0,
          sr: 66.67,
          isOut: true,
          dismissal: "b Hazlewood",
        },
        {
          name: "Virat Kohli",
          runs: 102,
          balls: 98,
          fours: 10,
          sixes: 2,
          sr: 104.08,
          isOut: false,
          isBatting: true,
        },
        {
          name: "KL Rahul",
          runs: 45,
          balls: 52,
          fours: 3,
          sixes: 1,
          sr: 86.54,
          isOut: true,
          dismissal: "lbw b Zampa",
        },
        {
          name: "Shreyas Iyer",
          runs: 38,
          balls: 30,
          fours: 4,
          sixes: 2,
          sr: 126.67,
          isOut: true,
          dismissal: "c Carey b Cummins",
        },
        {
          name: "Hardik Pandya",
          runs: 8,
          balls: 5,
          fours: 1,
          sixes: 0,
          sr: 160.0,
          isOut: false,
          isBatting: true,
        },
      ],
      bowling: [],
    },
    team2: {
      name: "Australia",
      flag: "🇦🇺",
      score: "",
      overs: "",
      runRate: "",
      batting: [],
      bowling: [
        {
          name: "Mitchell Starc",
          overs: "9",
          maidens: 1,
          runs: 52,
          wickets: 1,
          economy: 5.78,
        },
        {
          name: "Josh Hazlewood",
          overs: "8.3",
          maidens: 0,
          runs: 48,
          wickets: 1,
          economy: 5.65,
        },
        {
          name: "Pat Cummins",
          overs: "9",
          maidens: 0,
          runs: 61,
          wickets: 1,
          economy: 6.78,
          isBowling: true,
        },
        {
          name: "Adam Zampa",
          overs: "9",
          maidens: 0,
          runs: 67,
          wickets: 1,
          economy: 7.44,
        },
        {
          name: "Glenn Maxwell",
          overs: "7",
          maidens: 0,
          runs: 55,
          wickets: 0,
          economy: 7.86,
        },
      ],
    },
    summary: "India need 33 runs from 45 balls",
    recentOvers: [
      {
        over: 42,
        ball: 3,
        runs: 1,
        type: "normal",
        commentary: "Kohli drives to mid-off for a single",
        batsman: "V Kohli",
        bowler: "P Cummins",
        timestamp: "Just now",
      },
      {
        over: 42,
        ball: 2,
        runs: 4,
        type: "four",
        commentary: "FOUR! Pandya smashes through covers",
        batsman: "H Pandya",
        bowler: "P Cummins",
        timestamp: "1 min ago",
      },
      {
        over: 42,
        ball: 1,
        runs: 0,
        type: "dot",
        commentary: "Good length, defended back to the bowler",
        batsman: "H Pandya",
        bowler: "P Cummins",
        timestamp: "2 min ago",
      },
      {
        over: 41,
        ball: 6,
        runs: 6,
        type: "six",
        commentary: "SIX! Kohli launches it over long-on!",
        batsman: "V Kohli",
        bowler: "A Zampa",
        timestamp: "3 min ago",
      },
      {
        over: 41,
        ball: 5,
        runs: 1,
        type: "normal",
        commentary: "Single to deep square leg",
        batsman: "V Kohli",
        bowler: "A Zampa",
        timestamp: "4 min ago",
      },
      {
        over: 41,
        ball: 4,
        runs: 0,
        type: "dot",
        commentary: "Beaten outside off! Good delivery",
        batsman: "H Pandya",
        bowler: "A Zampa",
        timestamp: "5 min ago",
      },
      {
        over: 41,
        ball: 3,
        runs: 4,
        type: "four",
        commentary: "FOUR! Cut shot races to the boundary",
        batsman: "H Pandya",
        bowler: "A Zampa",
        timestamp: "6 min ago",
      },
      {
        over: 41,
        ball: 2,
        runs: 0,
        type: "wide",
        commentary: "Wide down the leg side",
        batsman: "H Pandya",
        bowler: "A Zampa",
        timestamp: "6 min ago",
      },
      {
        over: 41,
        ball: 1,
        runs: 1,
        type: "normal",
        commentary: "Flicked off the pads for a single",
        batsman: "V Kohli",
        bowler: "A Zampa",
        timestamp: "7 min ago",
      },
      {
        over: 40,
        ball: 6,
        runs: 0,
        type: "wicket",
        commentary: "OUT! Iyer caught at deep midwicket!",
        batsman: "S Iyer",
        bowler: "P Cummins",
        timestamp: "9 min ago",
      },
      {
        over: 40,
        ball: 5,
        runs: 6,
        type: "six",
        commentary: "SIX! Iyer goes big over cow corner!",
        batsman: "S Iyer",
        bowler: "P Cummins",
        timestamp: "10 min ago",
      },
      {
        over: 40,
        ball: 4,
        runs: 1,
        type: "normal",
        commentary: "Pushed to long-on for one",
        batsman: "V Kohli",
        bowler: "P Cummins",
        timestamp: "11 min ago",
      },
    ],
    partnership: {
      runs: 14,
      balls: 10,
      batsman1: "V Kohli",
      batsman2: "H Pandya",
    },
    lastWicket: "S Iyer c Carey b Cummins 38(30) - Score: 275/4",
    toss: "Australia won the toss and chose to bowl",
  },
  {
    id: "2",
    status: "live",
    tournament: "IPL 2026",
    venue: "Wankhede Stadium, Mumbai",
    matchType: "T20 - Match 42",
    team1: {
      name: "Mumbai Indians",
      flag: "🏏",
      score: "178/6",
      overs: "18.2",
      runRate: "9.71",
      batting: [
        {
          name: "Ishan Kishan",
          runs: 45,
          balls: 28,
          fours: 5,
          sixes: 2,
          sr: 160.71,
          isOut: true,
          dismissal: "c Dhoni b Jadeja",
        },
        {
          name: "Rohit Sharma",
          runs: 62,
          balls: 38,
          fours: 6,
          sixes: 3,
          sr: 163.16,
          isOut: true,
          dismissal: "b Deepak Chahar",
        },
        {
          name: "Suryakumar Yadav",
          runs: 35,
          balls: 22,
          fours: 3,
          sixes: 2,
          sr: 159.09,
          isOut: false,
          isBatting: true,
        },
        {
          name: "Tim David",
          runs: 22,
          balls: 14,
          fours: 2,
          sixes: 1,
          sr: 157.14,
          isOut: false,
          isBatting: true,
        },
      ],
      bowling: [],
    },
    team2: {
      name: "Chennai Super Kings",
      flag: "🏏",
      score: "165/8",
      overs: "20.0",
      runRate: "8.25",
      batting: [],
      bowling: [
        {
          name: "Deepak Chahar",
          overs: "4",
          maidens: 0,
          runs: 32,
          wickets: 2,
          economy: 8.0,
        },
        {
          name: "Ravindra Jadeja",
          overs: "4",
          maidens: 0,
          runs: 38,
          wickets: 1,
          economy: 9.5,
          isBowling: true,
        },
        {
          name: "Matheesha Pathirana",
          overs: "3.2",
          maidens: 0,
          runs: 28,
          wickets: 2,
          economy: 8.4,
        },
      ],
    },
    summary: "MI need 14 runs from 10 balls",
    recentOvers: [
      {
        over: 18,
        ball: 2,
        runs: 4,
        type: "four",
        commentary: "FOUR! SKY smashes it past point",
        batsman: "SK Yadav",
        bowler: "R Jadeja",
        timestamp: "Just now",
      },
      {
        over: 18,
        ball: 1,
        runs: 1,
        type: "normal",
        commentary: "Quick single to mid-off",
        batsman: "T David",
        bowler: "R Jadeja",
        timestamp: "1 min ago",
      },
    ],
    partnership: {
      runs: 42,
      balls: 28,
      batsman1: "SK Yadav",
      batsman2: "T David",
    },
    lastWicket: "H Pandya c Dhoni b Pathirana 12(8) - Score: 136/6",
    toss: "CSK won the toss and chose to bat",
  },
  {
    id: "3",
    status: "live",
    tournament: "The Ashes 2026",
    venue: "MCG, Melbourne",
    matchType: "Test - Day 3",
    team1: {
      name: "England",
      flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
      score: "342/7",
      overs: "87.0",
      runRate: "3.93",
      batting: [
        {
          name: "Zak Crawley",
          runs: 67,
          balls: 89,
          fours: 9,
          sixes: 1,
          sr: 75.28,
          isOut: true,
          dismissal: "c Carey b Starc",
        },
        {
          name: "Ben Duckett",
          runs: 82,
          balls: 110,
          fours: 11,
          sixes: 0,
          sr: 74.55,
          isOut: true,
          dismissal: "b Cummins",
        },
        {
          name: "Joe Root",
          runs: 95,
          balls: 142,
          fours: 8,
          sixes: 0,
          sr: 66.9,
          isOut: false,
          isBatting: true,
        },
        {
          name: "Harry Brook",
          runs: 54,
          balls: 78,
          fours: 6,
          sixes: 1,
          sr: 69.23,
          isOut: false,
          isBatting: true,
        },
      ],
      bowling: [],
    },
    team2: {
      name: "Australia",
      flag: "🇦🇺",
      score: "298",
      overs: "82.4",
      runRate: "3.61",
      batting: [],
      bowling: [
        {
          name: "Mitchell Starc",
          overs: "22",
          maidens: 4,
          runs: 78,
          wickets: 2,
          economy: 3.55,
        },
        {
          name: "Pat Cummins",
          overs: "20",
          maidens: 3,
          runs: 72,
          wickets: 3,
          economy: 3.6,
          isBowling: true,
        },
        {
          name: "Nathan Lyon",
          overs: "25",
          maidens: 5,
          runs: 82,
          wickets: 1,
          economy: 3.28,
        },
      ],
    },
    summary: "England lead by 44 runs, Day 3",
    recentOvers: [
      {
        over: 87,
        ball: 6,
        runs: 0,
        type: "dot",
        commentary: "Defended solidly by Root",
        batsman: "J Root",
        bowler: "P Cummins",
        timestamp: "Just now",
      },
      {
        over: 87,
        ball: 5,
        runs: 4,
        type: "four",
        commentary: "FOUR! Root drives beautifully through extra cover",
        batsman: "J Root",
        bowler: "P Cummins",
        timestamp: "1 min ago",
      },
    ],
    partnership: {
      runs: 89,
      balls: 145,
      batsman1: "J Root",
      batsman2: "H Brook",
    },
    lastWicket: "B Stokes c Smith b Cummins 22(38) - Score: 253/7",
    toss: "England won the toss and chose to bat",
  },
];
const MatchDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("scorecard");

  const match = matchesData.find((m) => m.id === id);
  const battingTeam = match.team1.batting.length ? match.team1 : match.team2;
  const bowlingTeam = match.team1.batting.length ? match.team2 : match.team1;
  if (!match) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Match not found</p>
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-blue-200 text-black">
          <div className="max-w-7xl mx-auto flex items-center gap-3 h-14 px-4">
            <button
              onClick={() => navigate("/")}
              className="p-1.5 rounded-lg hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex-1">
              <p className="text-xs opacity-70">{match.tournament}</p>
              <p className="text-sm font-semibold">{match.matchType}</p>
            </div>

            {match.status === "live" && (
              <span className="flex items-center gap-1 text-xs font-bold px-2 py-1 bg-red-500 rounded-full">
                <Radio className="w-3 h-3 animate-pulse" />
                LIVE
              </span>
            )}
          </div>
        </header>

        {/* Score Summary */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto p-4 space-y-3">
            {/* Team 1 */}
            <div className="flex justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">{match.team1.flag}</span>
                <span className="font-bold">{match.team1.name}</span>
              </div>
              <span className="font-bold">{match.team1.score}</span>
            </div>

            {/* Team 2 */}
            <div className="flex justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">{match.team2.flag}</span>
                <span className="font-bold">{match.team2.name}</span>
              </div>
              <span className="text-gray-500">{match.team2.score}</span>
            </div>

            {/* Summary */}
            <p className="text-sm text-blue-600 bg-blue-50 p-2 rounded">
              {match.summary}
            </p>

            {/* Info */}
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {match.venue}
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <Trophy className="w-3 h-3" /> {match.toss}
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto p-4">
          <Observations />
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto p-4">
          {/* Tab Buttons */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
            {["scorecard", "commentary", "info"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition ${
                  activeTab === tab
                    ? "bg-white shadow text-green-700"
                    : "text-gray-500"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Tab Content */}

          {activeTab === "scorecard" && (
            <div className="bg-white p-4 rounded-lg border">
              <h2 className="font-bold mb-2">Scorecard</h2>
              <ScorecardTab
                battingTeamName={battingTeam.name}
                bowlingTeamName={bowlingTeam.name}
                batting={battingTeam.batting}
                bowling={bowlingTeam.bowling}
                score={battingTeam.score}
                overs={battingTeam.overs}
                runRate={battingTeam.runRate}
                partnership={match.partnership} // ✅ FIXED
                lastWicket={match.lastWicket} // ✅ FIXED
              />
            </div>
          )}

          {activeTab === "commentary" && (
            <div className="bg-white p-4 rounded-lg border">
              <h2 className="font-bold mb-2">Commentary</h2>
              <p>Live commentary will appear here...</p>
            </div>
          )}

          {activeTab === "info" && (
            <div className="bg-white p-4 rounded-lg border">
              <h2 className="font-bold mb-2">Match Info</h2>
              <p>
                <strong>Tournament:</strong> {match.tournament}
              </p>
              <p>
                <strong>Venue:</strong> {match.venue}
              </p>
              <p>
                <strong>Status:</strong> {match.summary}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MatchDetail;
