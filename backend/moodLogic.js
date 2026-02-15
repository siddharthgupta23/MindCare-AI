function getSuggestion(moods) {
  if (moods.length < 3) {
    return "Keep checking in daily 😊";
  }

  const lastThree = moods.slice(-3);

  const stressedCount = lastThree.filter(
    m => m.mood === "Stressed" || m.mood === "Anxious"
  ).length;

  if (stressedCount >= 2) {
    return "Try deep breathing 🧘‍♂️ and take a short break 📵";
  }

  return "You're doing fine 👍 Maintain your routine 🌱";
}

module.exports = getSuggestion;
