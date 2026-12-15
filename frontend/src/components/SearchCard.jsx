import { useState } from "react";
import DropDown from "./DropDown";
import { Hospitals } from "../pages/Data"
import { useNavigate } from 'react-router'
import Buttons from '../components/Buttons'

const SearchCard = () => {
  const navigate = useNavigate();
  const [hospital, setHospital] = useState("");
  const [test, setTest] = useState("");
  const [date, setDate] = useState("");

  const hospitalOptions = Hospitals.map((h) => ({
    label: h.name,
    value: h.id,
  }));

  const testOptions = [
    ...new Set(Hospitals.flatMap((h) => h.tests)),
  ].map((test) => ({
    label: test,
    value: test,
  }));

  const handleSearch = () => {
    if ( !test || !date) {
      console.log("Please choose a hospital, a test and a date");
      return;
    }

    navigate(`/slots?hospital=${hospital}&test=${encodeURIComponent(test)}&date=${date}`);
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        <DropDown
          label="Hospital"
          id="hospital"
          options={hospitalOptions}
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
        />

        <DropDown
          label="Test"
          id="test"
          options={testOptions}
          value={test}
          onChange={(e) => setTest(e.target.value)}
        />

        <div className="flex flex-col gap-2">
          <label htmlFor="date" className="text-base font-semibold text-slate-500 pl-3">
            Date
          </label>

          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-slate-800"
          />
        </div>
      </div>
      <Buttons text="Find Slots" handleSearch= {handleSearch}
      />
    </>
  );
};

export default SearchCard;
