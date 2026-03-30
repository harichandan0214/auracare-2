import React from "react";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("onboarding"));
  const assessment = JSON.parse(localStorage.getItem("assessment"));

  if (!user) {
    return (
      <div className="p-6">
        <h2>No user found</h2>
        <p>Please complete onboarding first.</p>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="p-6">
        <h2>No assessment found</h2>
        <p>Please complete assessment first.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-4">
          Hey, {user.preferred_name} 👋
        </h1>

        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="text-xl font-semibold mb-2">Your Info</h2>
          <p><b>Age:</b> {user.age}</p>
          <p><b>Gender:</b> {user.gender}</p>
          <p><b>Profession:</b> {user.profession}</p>
        </div>

        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="text-xl font-semibold mb-2">Assessment Result</h2>
          <p><b>Primary State:</b> {assessment.result.mental_health_state.primary_state}</p>
          <p><b>Severity:</b> {assessment.result.mental_health_state.severity}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Feedback</h2>
          <p>{assessment.result.empathetic_feedback}</p>
        </div>

      </div>
    </div>
  );
}