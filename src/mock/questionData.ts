import {  MCQData, QAData, WordSpellingData } from "@/webcomponents/teacher";

export const MOCK_MCQ_LIST: MCQData[] = [
  {
    question: "What does the word 'arid' describe?",
    options: ["A tropical rainforest", "A very dry climate", "A snowy mountain", "A windy coastline"],
    correctIndex: 1,
    explanation: "'Arid' means having little or no rain; too dry or barren to support vegetation."
  },
  {
    question: "Which of these is a synonym for 'frigid'?",
    options: ["Boiling", "Lukewarm", "Freezing", "Humid"],
    correctIndex: 2,
    explanation: "'Frigid' is used to describe intense cold, often below the freezing point."
  },
  {
    question: "A 'gale' is a term used to describe:",
    options: ["Heavy snowfall", "Very strong winds", "A light drizzle", "A heatwave"],
    correctIndex: 1,
    explanation: "A gale is a very strong wind, typically used in maritime and weather forecasts."
  },
  {
    question: "What is 'humidity'?",
    options: ["The amount of water vapor in the air", "The speed of the wind", "The weight of the clouds", "The temperature of the ocean"],
    correctIndex: 0,
    explanation: "Humidity measures how much moisture or water vapor is present in the atmosphere."
  },
  {
    question: "Which word describes a 'mild' climate?",
    options: ["Extreme", "Harsh", "Temperate", "Volatile"],
    correctIndex: 2,
    explanation: "A temperate climate is mild, meaning it is neither extremely hot nor extremely cold."
  }
];

export const MOCK_GAP_FILL_LIST: MCQData[] = [
  {
    question: "The weather forecast says there will be heavy ___ throughout the afternoon.",
    options: ["sunshine", "precipitation", "drought", "breeze"],
    correctIndex: 1,
    explanation: "Precipitation is the general term for rain, snow, sleet, or hail."
  },
  {
    question: "Farmers are struggling because the current ___ has lasted for months.",
    options: ["flood", "blizzard", "drought", "mist"],
    correctIndex: 2,
    explanation: "A drought is a prolonged period of abnormally low rainfall."
  },
  {
    question: "Please drive carefully; the thick ___ is making it hard to see the road.",
    options: ["fog", "heat", "wind", "humidity"],
    correctIndex: 0,
    explanation: "Fog is a thick cloud of tiny water droplets near the earth's surface that restricts visibility."
  },
  {
    question: "The sky turned dark, and we heard a loud clap of ___.",
    options: ["lightning", "thunder", "rain", "hail"],
    correctIndex: 1,
    explanation: "Thunder is the sound caused by lightning."
  },
  {
    question: "The morning ___ on the grass sparkled in the sunlight.",
    options: ["dew", "dust", "smoke", "smog"],
    correctIndex: 0,
    explanation: "Dew is tiny drops of water that form on cool surfaces at night."
  }
];

// export const MOCK_MATCHING_LIST: MatchingQuestionData[] = [
//   {
//     question: "Match the natural disaster to its description.",
//     pairs: [
//       { id: "m1", left: "Tsunami", right: "Giant ocean wave", isCorrectlyMatched: false },
//       { id: "m2", left: "Tornado", right: "Rotating column of air", isCorrectlyMatched: false },
//       { id: "m3", left: "Avalanche", right: "Rapid flow of snow down a hill", isCorrectlyMatched: false },
//       { id: "m4", left: "Wildfire", right: "Uncontrolled fire in nature", isCorrectlyMatched: false }
//     ]
//   },
//   {
//     question: "Match the cloud type to its appearance.",
//     pairs: [
//       { id: "c1", left: "Cirrus", right: "Thin and wispy", isCorrectlyMatched: false },
//       { id: "c2", left: "Cumulus", right: "Fluffy and cotton-like", isCorrectlyMatched: false },
//       { id: "c3", left: "Stratus", right: "Flat gray blanket", isCorrectlyMatched: false },
//       { id: "c4", left: "Nimbus", right: "Dark and rain-bearing", isCorrectlyMatched: false }
//     ]
//   },
//   {
//     question: "Match the instrument to what it measures.",
//     pairs: [
//       { id: "i1", left: "Thermometer", right: "Temperature", isCorrectlyMatched: false },
//       { id: "i2", left: "Barometer", right: "Air Pressure", isCorrectlyMatched: false },
//       { id: "i3", left: "Anemometer", right: "Wind Speed", isCorrectlyMatched: false },
//       { id: "i4", left: "Hygrometer", right: "Humidity", isCorrectlyMatched: false }
//     ]
//   },
//   {
//     question: "Match the adjective to its opposite.",
//     pairs: [
//       { id: "a1", left: "Arid", right: "Humid", isCorrectlyMatched: false },
//       { id: "a2", left: "Frigid", right: "Torrid", isCorrectlyMatched: false },
//       { id: "a3", left: "Calm", right: "Stormy", isCorrectlyMatched: false },
//       { id: "a4", left: "Clear", right: "Overcast", isCorrectlyMatched: false }
//     ]
//   },
//   {
//     question: "Match the prefix to its meaning.",
//     pairs: [
//       { id: "p1", left: "Pre-", right: "Before", isCorrectlyMatched: false },
//       { id: "p2", left: "Re-", right: "Again", isCorrectlyMatched: false },
//       { id: "p3", left: "Un-", right: "Not", isCorrectlyMatched: false },
//       { id: "p4", left: "Mis-", right: "Wrongly", isCorrectlyMatched: false }
//     ]
//   }
// ];

export const MOCK_QA_LIST: QAData[] = [
  {
    question: "What is the scientific study of weather called?",
    answer: "Meteorology"
  },
  {
    question: "Which gas makes up the majority of Earth's atmosphere?",
    answer: "Nitrogen"
  },
  {
    question: "What is the name of the scale used to measure hurricane intensity?",
    answer: "Saffir-Simpson Scale"
  },
  {
    question: "What do we call the center of a hurricane?",
    answer: "The Eye"
  },
  {
    question: "In which layer of the atmosphere does most weather occur?",
    answer: "Troposphere"
  }
];

export const MOCK_SPELLING_LIST: WordSpellingData[] = [
  {
    prompt: "The release of water from the sky in the form of rain, snow, or hail.",
    answer: "Precipitation",
    promptType: "definition"
  },
  {
    prompt: "Temperature",
    answer: "The degree or intensity of heat present in a substance or object.",
    promptType: "word"
  },
  {
    prompt: "A flash of bright light in the sky caused by electricity.",
    answer: "Lightning",
    promptType: "definition"
  },
  {
    prompt: "Atmosphere",
    answer: "The envelope of gases surrounding the earth or another planet.",
    promptType: "word"
  },
  {
    prompt: "A prediction of future weather conditions.",
    answer: "Forecast",
    promptType: "definition"
  }
];