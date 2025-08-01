import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const moodOption = [
  { id: 1, label: "Happy", emoji: "😊" },
  { id: 2, label: "Sad", emoji: "🥹" },
  { id: 3, label: "Angry", emoji: "😠" },
  { id: 4, label: "Excited", emoji: "🤩" },
  { id: 5, label: "Bored", emoji: "😑" },
  { id: 6, label: "Anxious", emoji: "😟" },
];

const moodLog = [
  {
    date: "2025-07-30",
    mood: { id: 1, label: "Happy", emoji: "😊" },
  },
  {
    date: "2025-07-29",
    mood: { id: 5, label: "Bored", emoji: "😑" },
  },
];

export default function App() {
  return (
    <div className="App">
      <h1 className="text-blue-600 text-5xl font-semibold text-center">Mood Tracker App</h1>
      <MainContent />
    </div>
  );
}

function MainContent() {
  const [mood, setMood] = useState("");
  const [saveDate, setSaveDate] = useState("");
  const [addMoodLog, setAddMoodLog] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  function handleNext() {
    setCurrentDate((prevDate) => {
      const newDate = new Date(prevDate); // create a copy
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  }

  function handlePrev() {
    setCurrentDate((prevDate) => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const moodObj = moodOption.filter((m) => m.emoji === mood).map((m) => m);

    setAddMoodLog((ml) => ml.concat({ date: saveDate, mood: moodObj[0] }));
  }

  const newMoodLog = [...moodLog, ...addMoodLog];

  return (
    <main className="flex flex-col-reverse gap-5 lg:flex-row h-screen items-center justify-center">
      <Calender>
        <CalenderHeader
          currentDate={currentDate}
          currentYear={currentYear}
          onPrev={handlePrev}
          onNext={handleNext}
        />
        <>
          <CalenderWeekDays />
          <CalenderDays>
            <CalenderList
              currentYear={currentYear}
              currentMonth={currentMonth}
              newMoodLog={newMoodLog}
            />
          </CalenderDays>
        </>
      </Calender>

      <MoodForm onSubmit={handleSubmit}>
        <MoodFormHeader mood={mood} />
        <DisplayMood mood={mood} />
        <SelectMood mood={mood} setMood={setMood} />
        <SaveMood mood={mood} saveDate={saveDate} setSaveDate={setSaveDate} />
      </MoodForm>
    </main>
  );
}

function Calender({ children }) {
  return (
    <section className="flex flex-col gap-7 w-full max-w-[700px] bg-blue-500 p-5 rounded-lg">
      {children}
    </section>
  );
}

function CalenderHeader({ currentDate, currentYear, onPrev, onNext }) {
  const month = currentDate.toLocaleString("default", { month: "long" });

  return (
    <div className="flex justify-between text-white font-bold">
      <button onClick={onPrev}>
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <h2>
        {month} {currentYear}
      </h2>
      <button onClick={onNext}>
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
}

function CalenderWeekDays() {
  return (
    <div className="grid grid-cols-7 place-items-center text-white text-lg font-bold">
      <div>Sun</div>
      <div>Mon</div>
      <div>Tue</div>
      <div>Wed</div>
      <div>Thur</div>
      <div>Fri</div>
      <div>Sat</div>
    </div>
  );
}

function CalenderDays({ children }) {
  return (
    <ul className="grid grid-cols-7 place-items-center gap-y-2 gap-x-8 font-semibold text-blue-950 text-lg">
      {children}
    </ul>
  );
}

function CalenderList({ currentYear, currentMonth, newMoodLog }) {
  const firstDay = new Date(currentYear, currentMonth, 1);
  const dayOfWeek = firstDay.getDay();

  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = dayOfWeek + lastDay.getDate();

  const savedDate = newMoodLog[0].date;

  return Array.from({ length: daysInMonth }, (_, i) => i + 1).map((i) => {
    if (i > dayOfWeek) {
      const dayNum = i - dayOfWeek;
      const fullDate = `${currentYear}-${String(currentMonth + 1).padStart(
        2,
        "0"
      )}-${String(dayNum).padStart(2, "0")}`;

      const matchedMood = newMoodLog.find((entry) => entry.date === fullDate);

      return (
        <li
          className="bg-gradient-to-br from-blue-300 to-blue-500 w-24 h-16 p-3 flex items-center rounded text-xl"
          key={i}
        >
          {dayNum}
          {matchedMood && (
            <span className="ml-2 text-3xl">{matchedMood.mood.emoji}</span>
          )}
        </li>
      );
    } else {
      const day = i - dayOfWeek + 1;
      return <li key={i}>{daysInMonth + i - dayOfWeek * 2}</li>;
    }
  });
}

function MoodForm({ children, onSubmit }) {
  return (
    <form
      className="flex flex-col w-full max-w-[400px] gap-7 bg-blue-500 p-5 rounded-lg font-semibold text-white text-xl bg-gradient-to-b from-blue-400 to-blue-600"
      onSubmit={onSubmit}
    >
      {children}
    </form>
  );
}

function MoodFormHeader({ mood }) {
  return (
    <h2 className="text-center text-2xl">
      {!mood
        ? "How do you feel today?"
        : `I feel ${moodOption
            .filter((m) => m.emoji === mood)
            .map((el) => el.label.toLowerCase())}`}
    </h2>
  );
}

function DisplayMood({ mood }) {
  return (
    <div className="flex justify-around text-7xl ">
      {!mood
        ? moodOption.map((m) => (
            <span className="text-3xl" key={m.id}>
              {m.emoji}
            </span>
          ))
        : mood}
    </div>
  );
}

function SelectMood({ mood, setMood }) {
  return (
    <select
      className="text-blue-950 rounded p-1"
      value={mood}
      onChange={(e) => setMood(e.target.value)}
    >
      <MoodList />
    </select>
  );
}

function MoodList() {
  return (
    <>
      <option value={""}>I feel ...</option>

      {moodOption.map((opt) => (
        <option value={opt.emoji} key={opt.id}>
          {opt.label}
        </option>
      ))}
    </>
  );
}

function SaveMood({ mood, saveDate, setSaveDate }) {
  if (!mood) return;
  return (
    <>
      <label className="text-center">
        Choose a date to save this state ...
      </label>

      <input
        className="text-blue-950 rounded px-2 p-1"
        type="date"
        value={saveDate}
        onChange={(e) => setSaveDate(e.target.value)}
      />

      {saveDate ? <button>Save</button> : null}
    </>
  );
}
