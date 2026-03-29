import { Radio } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MatchCard = ({
  id,
  status,
  tournament,
  venue,
  team1,
  team2,
  summary,
}) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => id && navigate(`/match/${id}`)}
      className="bg-white rounded-xl border p-5 hover:shadow-lg transition-all duration-300 cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-medium text-gray-500">{tournament}</span>

        {status === "live" && (
          <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-600">
            <Radio className="w-3 h-3 animate-pulse" />
            LIVE
          </span>
        )}

        {status === "completed" && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">
            COMPLETED
          </span>
        )}

        {status === "upcoming" && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-600">
            UPCOMING
          </span>
        )}
      </div>

      {/* Teams */}
      <div className="space-y-3">
        <TeamRow {...team1} isLive={status === "live"} />
        <TeamRow {...team2} isLive={status === "live"} />
      </div>

      {/* Summary */}
      {summary && (
        <p className="mt-4 pt-3 border-t text-xs font-medium text-blue-600">
          {summary}
        </p>
      )}

      {/* Venue */}
      <p className="mt-2 text-xs text-gray-500">{venue}</p>
    </div>
  );
};

const TeamRow = ({ name, flag, score, overs, isLive }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <span className="text-xl">{flag}</span>
      <span className="text-sm font-semibold">{name}</span>
    </div>

    {score && (
      <div className="flex items-center gap-2">
        <span
          className={`text-lg font-bold ${isLive ? "text-black" : "text-gray-400"}`}
        >
          {score}
        </span>
        {overs && <span className="text-xs text-gray-500">({overs})</span>}
      </div>
    )}
  </div>
);

export default MatchCard;
