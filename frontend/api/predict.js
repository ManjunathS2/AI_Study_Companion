function determineStudyPlan({ energy_level, quiz_score, days_to_exam }) {
  const energy = Number(energy_level);
  const score = Number(quiz_score);
  const days = Number(days_to_exam);

  if (energy >= 4 && score >= 70 && days > 7) {
    return "Heavy Study Day";
  }

  if (energy <= 2 || (score < 60 && days <= 5)) {
    return "Revision-Only Day";
  }

  return "Light Study Day";
}

export default function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  const incomingData = request.body || {};
  const recommendedPlan = determineStudyPlan(incomingData);

  return response.status(200).json({
    status: "success",
    inputs_received: incomingData,
    ai_recommendation: recommendedPlan,
  });
}
