// tools.js
export const tools = {
  // Suggest a fun icebreaker based on user's interests
  icebreaker: (interest) => {
    console.log("💌 Icebreaker tool used for interest:", interest);
    const icebreakers = {
      music: "Hey! What's your current favorite song?",
      movies: "I love movies too! Seen any good ones lately?",
      travel: "If you could travel anywhere tomorrow, where would you go?",
      sports: "Are you into sports? Which team do you support?",
      books: "What's the last book you really enjoyed reading?",
    };
    return (
      icebreakers[interest.toLowerCase()] ||
      "Hey! Tell me something fun about yourself!"
    );
  },

  // Quick compatibility check based on age difference
  compatibility: (age1, age2) => {
    console.log("💖 Compatibility tool used:", age1, age2);
    const diff = Math.abs(age1 - age2);
    if (diff <= 5) return "High compatibility ❤️";
    if (diff <= 10) return "Moderate compatibility 🙂";
    return "Low compatibility 😕";
  },

  // Suggest a date idea
  dateIdea: (preference) => {
    console.log("🎉 Date idea tool used for preference:", preference);
    const ideas = {
      food: "Try a fun cooking class together!",
      outdoors: "Go for a hike or picnic in the park.",
      movies: "Catch a movie and discuss it over coffee.",
      music: "Attend a live concert or music event.",
      gaming: "Play your favorite video games together online or offline!",
    };
    return (
      ideas[preference.toLowerCase()] ||
      "Take a walk and enjoy some good conversation!"
    );
  },
};
