import React, { useState } from "react";

const initialData = [
  {
    id: "1",
    question: "Highest Inning Runs in IPL (1st Inn)",
    no: 280,
    yes: 290,
  },
  {
    id: "2",
    question: "Lowest Inning Runs in IPL (both Inn)",
    no: 75,
    yes: 80,
  },
  {
    id: "3",
    question: "Lowest Inning Runs in IPL (1st Inn)",
    no: 92,
    yes: 97,
  },
  {
    id: "4",
    question: "Highest Partnership Balls in IPL",
    no: 102,
    yes: 108,
  },
  {
    id: "5",
    question: "Highest Partnership Runs in IPL",
    no: 185,
    yes: 195,
  },
];

const FancyMarket = () => {
  const [data, setData] = useState(
    initialData.map((item) => ({
      ...item,
      my: null, // user prediction
    })),
  );

  const handleClick = (id, type, value) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, my: { type, value } } : item,
      ),
    );
  };

  return (
    <div className="w-full border rounded-lg overflow-hidden">
      {/* HEADER */}
      <div className="flex text-sm font-bold">
        <div className="flex-1 bg-blue-100 p-3">Event</div>
        <div className="w-32 bg-yellow-200 text-center p-3">Prediction</div>
        <div className="w-32 bg-pink-200 text-center p-3">NO</div>
        <div className="w-32 bg-blue-200 text-center p-3">YES</div>
      </div>

      {/* ROWS */}
      {data.map((item) => (
        <div key={item.id} className="flex border-t text-sm items-center">
          {/* QUESTION */}
          <div className="flex-1 bg-gray-100 p-3">
            <p className="font-medium">{item.question}</p>
          </div>

          {/* PREDICTION (MY) */}
          <div className="w-32 text-center p-3 bg-yellow-200">
            {item.my ? (
              <span className="font-bold text-gray-700">
                {item.my.type.toUpperCase()} ({item.my.value})
              </span>
            ) : (
              <span className="text-gray-400">-</span>
            )}
          </div>

          {/* NO */}
          <div
            onClick={() => handleClick(item.id, "no", item.no)}
            className={`w-32 cursor-pointer text-center p-3 bg-pink-200 hover:bg-pink-400 transition
              ${item.my?.type === "no" ? "ring-2 ring-black" : ""}
            `}
          >
            <p className="font-bold">{item.no}</p>
            <p className="text-xs">100</p>
          </div>

          {/* YES */}
          <div
            onClick={() => handleClick(item.id, "yes", item.yes)}
            className={`w-32 cursor-pointer text-center p-3 bg-blue-200 hover:bg-blue-400 transition
              ${item.my?.type === "yes" ? "ring-2 ring-black" : ""}
            `}
          >
            <p className="font-bold">{item.yes}</p>
            <p className="text-xs">100</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FancyMarket;
