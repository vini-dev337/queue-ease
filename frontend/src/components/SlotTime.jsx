import React from 'react'

function SlotTime({ time, booked, selected, onSelect }) {
  const base = "text-sm px-4 py-2 rounded-lg";

  if (booked) {
    return (
      <button disabled className={`${base} bg-slate-100 text-slate-400 cursor-not-allowed`}>
        {time}
      </button>
    );
  }

  return (
    <button
      onClick={onSelect}
      className={`${base} ${
        selected
          ? "bg-blue-600 text-white"
          : "bg-blue-100 text-blue-950 hover:bg-blue-200"
      }`}
    >
      {time}
    </button>
  );
}

export default SlotTime