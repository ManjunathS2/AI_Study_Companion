import React, { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    energy_level: 4,
    sleep_hours: 7,
    quiz_score: 80,
    days_to_exam: 12,
  });

  const [aiResult, setAiResult] = useState(null);

  const handleUpdate = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: Number(value) }));
    setError(null);
  };

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      setAiResult(data.ai_recommendation);
      setStep(2);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Could not connect to the AI service. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const studyPlans = {
    "Heavy Study Day": {
      theme: "bg-green-100 border-green-500 text-green-800",
      icon: "🚀",
      tasks: [
        { icon: "📘", text: "Learn new core topic (2 hours)" },
        { icon: "💻", text: "Build out one full project module" },
        { icon: "🗣️", text: "Advanced English speaking practice (45 minutes)" },
        { icon: "📝", text: "Solve 10 algorithm questions" },
      ],
    },
    "Light Study Day": {
      theme: "bg-blue-100 border-blue-500 text-blue-800",
      icon: "⚖️",
      tasks: [
        { icon: "📘", text: "Revise core concepts for 1 hour (no new topics)" },
        { icon: "🗣️", text: "Daily English vocabulary review (30 minutes)" },
        { icon: "💻", text: "Solve 5 easy logic problems for practice" },
      ],
    },
    "Revision-Only Day": {
      theme: "bg-amber-100 border-amber-500 text-amber-800",
      icon: "☕",
      tasks: [
        { icon: "🛌", text: "No new technical topics today - focus on rest" },
        {
          icon: "🗂️",
          text: "Organize notes and review flashcards (30 minutes)",
        },
        { icon: "📺", text: "Watch an English show or listen to a podcast" },
      ],
    },
  };

  const activePlan = aiResult
    ? studyPlans[aiResult]
    : studyPlans["Light Study Day"];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Adaptive AI Study Companion
          </h1>
          <p className="text-sm text-blue-100 mt-2 font-medium">
            Personalized Study Plans Using Machine Learning
          </p>
        </div>

        <div className="bg-slate-50 py-3 text-center text-sm font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
          Step {step} of 2
        </div>

        <div className="p-6 md:p-10">
          {step === 1 && (
            <div className="space-y-8 animate-fade-in-up">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                  Daily Check-In
                </h2>
                <p className="text-slate-500 mt-1 text-sm">
                  How are you feeling today? Let the AI adjust your schedule.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
                  <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center">
                    <span className="text-yellow-500 text-lg mr-2">⚡</span>{" "}
                    Energy Level
                  </label>
                  <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => handleUpdate("energy_level", num)}
                        className={`flex-1 py-2 rounded-lg font-bold text-lg transition-all duration-200 ${
                          formData.energy_level === num
                            ? "bg-blue-600 text-white shadow-md transform scale-105"
                            : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
                  <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center">
                    <span className="text-indigo-400 text-lg mr-2">😴</span>{" "}
                    Sleep (Hours)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="4"
                      max="10"
                      value={formData.sleep_hours}
                      onChange={(e) =>
                        handleUpdate("sleep_hours", e.target.value)
                      }
                      className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-2xl font-bold text-indigo-600 w-12 text-center">
                      {formData.sleep_hours}
                    </span>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
                  <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center">
                    <span className="text-green-500 text-lg mr-2">📊</span>{" "}
                    Recent Quiz Score (%)
                  </label>
                  <input
                    type="number"
                    value={formData.quiz_score}
                    onChange={(e) => handleUpdate("quiz_score", e.target.value)}
                    className="w-full text-2xl font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  />
                </div>

                <div className="border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
                  <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center">
                    <span className="text-red-400 text-lg mr-2">📅</span> Days
                    Until Exam
                  </label>
                  <input
                    type="number"
                    value={formData.days_to_exam}
                    onChange={(e) =>
                      handleUpdate("days_to_exam", e.target.value)
                    }
                    className="w-full text-2xl font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm font-medium border border-red-200">
                  {error}
                </div>
              )}

              <button
                onClick={handleGeneratePlan}
                disabled={isLoading}
                className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl mt-4 text-lg flex items-center justify-center"
              >
                {isLoading ? "Analyzing Data..." : "Analyze My Day →"}
              </button>
            </div>
          )}

          {step === 2 && aiResult && (
            <div className="space-y-8 animate-fade-in-up">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Step 2: Your Personalized Plan
                </h2>
                <p className="text-slate-500 mt-1">
                  Based on your current energy and performance.
                </p>
              </div>

              <div
                className={`border-l-4 p-5 rounded-r-xl shadow-sm flex items-center justify-center gap-3 ${activePlan.theme}`}
              >
                <span className="text-3xl">{activePlan.icon}</span>
                <p className="font-bold text-xl tracking-tight">{aiResult}</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm">
                <h3 className="font-bold text-slate-800 mb-5 pb-3 border-b border-slate-100">
                  Today's Study Checklist
                </h3>
                <ul className="space-y-4">
                  {activePlan.tasks.map((task, index) => (
                    <li
                      key={index}
                      className="flex items-start p-3 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      <span className="mr-3 text-xl">{task.icon}</span>
                      <span className="text-slate-700 font-medium">
                        {task.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setStep(1)}
                className="w-full border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600 font-bold py-4 px-6 rounded-xl transition-all duration-200"
              >
                ← Edit Inputs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
