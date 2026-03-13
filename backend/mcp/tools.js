export const tools = {
  calculator: (a, b) => {
    console.log("🧮 Calculator tool used:", a, b);
    return a + b;
  },

  weather: (city) => {
    console.log("🌤 Weather tool used for:", city);
    return `Weather in ${city} is 30°C`;
  },
};
