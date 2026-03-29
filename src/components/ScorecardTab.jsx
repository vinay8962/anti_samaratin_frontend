import React from "react";

const ScorecardTab = ({
  battingTeamName,
  bowlingTeamName,
  batting,
  bowling,
  score,
  overs,
  runRate,
  partnership,
  lastWicket,
}) => {
  const totalRuns = batting.reduce((sum, b) => sum + b.runs, 0);
  const extras = score ? parseInt(score.split("/")[0]) - totalRuns : 0;

  return (
    <div className="space-y-6">
      {/* Batting */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="flex justify-between px-4 py-3 bg-gray-100 border-b">
          <span className="font-bold text-sm">{battingTeamName} - Batting</span>
          <span className="font-bold text-sm text-green-600">
            {score} ({overs} Ov)
          </span>
        </div>

        <div className="grid grid-cols-[1fr_40px_40px_30px_30px_45px] px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
          <span>Batter</span>
          <span className="text-center">R</span>
          <span className="text-center">B</span>
          <span className="text-center">4s</span>
          <span className="text-center">6s</span>
          <span className="text-center">SR</span>
        </div>

        {batting.map((b, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_40px_40px_30px_30px_45px] px-4 py-2 border-t ${
              b.isBatting ? "bg-green-50" : ""
            }`}
          >
            <div>
              <span className="text-sm font-semibold">
                {b.name}
                {b.isBatting && <span className="text-green-600 ml-1">*</span>}
              </span>
              {b.dismissal && (
                <p className="text-xs text-gray-500">{b.dismissal}</p>
              )}
            </div>

            <span className="text-center font-bold">{b.runs}</span>
            <span className="text-center text-gray-500">{b.balls}</span>
            <span className="text-center text-gray-500">{b.fours}</span>
            <span className="text-center text-gray-500">{b.sixes}</span>
            <span className="text-center text-gray-500">
              {b.sr?.toFixed(1)}
            </span>
          </div>
        ))}

        <div className="px-4 py-2 bg-gray-50 border-t text-xs text-gray-500">
          Extras: {extras > 0 ? extras : 4}
        </div>
      </div>

      {/* Partnership + Run Rate */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl border p-3">
          <p className="text-xs text-gray-500">Partnership</p>
          <p className="text-lg font-bold">
            {partnership.runs} ({partnership.balls})
          </p>
          <p className="text-xs text-gray-500">
            {partnership.batsman1} & {partnership.batsman2}
          </p>
        </div>

        <div className="bg-white rounded-xl border p-3">
          <p className="text-xs text-gray-500">CRR</p>
          <p className="text-lg font-bold text-green-600">{runRate}</p>
        </div>
      </div>

      {/* Bowling */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="px-4 py-3 bg-gray-100 border-b">
          <span className="font-bold text-sm">{bowlingTeamName} - Bowling</span>
        </div>

        <div className="grid grid-cols-[1fr_40px_30px_40px_30px_45px] px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
          <span>Bowler</span>
          <span className="text-center">O</span>
          <span className="text-center">M</span>
          <span className="text-center">R</span>
          <span className="text-center">W</span>
          <span className="text-center">Econ</span>
        </div>

        {bowling.map((b, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_40px_30px_40px_30px_45px] px-4 py-2 border-t ${
              b.isBowling ? "bg-green-50" : ""
            }`}
          >
            <span className="font-semibold">
              {b.name}
              {b.isBowling && <span className="text-green-600 ml-1">*</span>}
            </span>

            <span className="text-center text-gray-500">{b.overs}</span>
            <span className="text-center text-gray-500">{b.maidens}</span>
            <span className="text-center text-gray-500">{b.runs}</span>
            <span className="text-center font-bold text-red-500">
              {b.wickets}
            </span>
            <span className="text-center text-gray-500">
              {b.economy?.toFixed(1)}
            </span>
          </div>
        ))}
      </div>

      {/* Last Wicket */}
      <div className="bg-white rounded-xl border p-3">
        <p className="text-xs text-gray-500">Last Wicket</p>
        <p className="text-sm font-medium">{lastWicket}</p>
      </div>
    </div>
  );
};

export default ScorecardTab;
