import SlotTime from "./SlotTime";

function SlotCard({ hospital, selectedTime, onSelectSlot }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-blue-950">{hospital.name}</h3>
      <p className="text-sm text-slate-500 mb-4">{hospital.address}</p>

      <div className="flex flex-wrap gap-2">
        {hospital.slots.map((slot) => (
          <SlotTime
            key={slot.time}
            time={slot.time}
            booked={slot.booked}
            selected={selectedTime === slot.time}
            onSelect={() => onSelectSlot(slot.time)}
          />
        ))}
      </div>
    </div>
  );
}

export default SlotCard;