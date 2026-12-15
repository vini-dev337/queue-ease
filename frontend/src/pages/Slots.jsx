import { useState } from "react";
import { useSearchParams } from "react-router";
import { Hospitals } from "./Data";
import SlotCard from "../components/SlotCard";

function Slots() {
  const [params] = useSearchParams();
  const hospitalId = params.get("hospital");
  const test = params.get("test");
  const date = params.get("date");

  const [selected, setSelected] = useState(null);

  const results = Hospitals.filter((h) => {
    const hospitalMatch = !hospitalId || h.id === Number(hospitalId);
    const testMatch = !test || h.tests.includes(test);
    return hospitalMatch && testMatch;
  });

  return (
    <div className="max-w-300 mx-auto px-8 bg-slate-50">
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-6 text-blue-950">
        {test} · {date} · {results.length} hospitals
      </div>

      <div className="flex flex-col gap-4">
        {results.map((h) => (
          <SlotCard
            key={h.id}
            hospital={h}
            selectedTime={selected?.hospitalId === h.id ? selected.time : null}
            onSelectSlot={(time) => setSelected({ hospitalId: h.id, time })}
          />
        ))}
      </div>

      <button
        disabled={!selected}
        className="w-full mt-6 h-12 rounded-lg bg-blue-600 text-white font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
      >
        Book slot
      </button>
    </div>
  );
}

export default Slots;