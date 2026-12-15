// Dummy data for QueueEase (later this will come from the backend)
export const Hospitals = [
  {
    id: 1,
    name: "City Care Hospital",
    address: "Sector 13, Panipat",
    tests: ["Ultrasound", "X-ray", "Blood test"],
    slots: [
      { time: "9:00 AM", booked: false },
      { time: "9:30 AM", booked: false },
      { time: "10:00 AM", booked: false },
      { time: "10:30 AM", booked: true },
      { time: "11:00 AM", booked: false },
      { time: "11:30 AM", booked: true },
    ],
  },
  {
    id: 2,
    name: "Metro Diagnostics",
    address: "GT Road, Panipat",
    tests: ["Ultrasound", "Blood test"],
    slots: [
      { time: "12:00 PM", booked: false },
      { time: "12:30 PM", booked: false },
      { time: "1:00 PM", booked: true },
      { time: "1:30 PM", booked: false },
    ],
  },
  {
    id: 3,
    name: "Sunrise Multispeciality Hospital",
    address: "Model Town, Panipat",
    tests: ["Ultrasound", "X-ray", "Blood test", "CT Scan"],
    slots: [
      { time: "9:00 AM", booked: true },
      { time: "9:30 AM", booked: false },
      { time: "10:00 AM", booked: false },
      { time: "10:30 AM", booked: false },
      { time: "11:00 AM", booked: true },
      { time: "11:30 AM", booked: false },
    ],
  },
  // {
  //   id: 4,
  //   name: "Apex Diagnostic Centre",
  //   address: "GT Road, Panipat",
  //   tests: ["Ultrasound", "X-ray", "Blood test", "MRI", "CT Scan"],
  //   slots: [
  //     { time: "9:00 AM", booked: false },
  //     { time: "9:30 AM", booked: true },
  //     { time: "10:00 AM", booked: false },
  //     { time: "10:30 AM", booked: false },
  //     { time: "11:00 AM", booked: false },
  //     { time: "11:30 AM", booked: true },
  //   ],
  // }
];