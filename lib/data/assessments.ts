export type AssessmentTarget = {
  attribute: string;
  weight: number; // portion of the computed score applied to this attribute
};

export type Assessment = {
  id: string;
  title: string;
  icon: string;
  instructions: string;
  inputLabel: string;
  inputUnit: string;
  inputType: "count" | "time" | "quiz";
  min: number;
  max: number;
  // Converts the raw self-reported input into a 20-90 estimated rating
  score: (raw: number) => number;
  targets: AssessmentTarget[];
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export const assessments: Assessment[] = [
  {
    id: "juggling",
    title: "Juggling",
    icon: "⚽",
    instructions: "Juggle the ball with your feet and count your longest streak without it hitting the ground.",
    inputLabel: "Longest streak",
    inputUnit: "touches",
    inputType: "count",
    min: 0,
    max: 200,
    score: (raw) => clamp(30 + raw * 1.1, 20, 85),
    targets: [
      { attribute: "ball_control", weight: 0.75 },
      { attribute: "confidence", weight: 0.25 },
    ],
  },
  {
    id: "passing-accuracy",
    title: "Passing Accuracy",
    icon: "🎨",
    instructions: "Pass to a 3-yard target 20 times from 10 yards away. Count how many hit the target.",
    inputLabel: "Successful passes",
    inputUnit: "out of 20",
    inputType: "count",
    min: 0,
    max: 20,
    score: (raw) => clamp(20 + (raw / 20) * 70, 20, 90),
    targets: [
      { attribute: "short_passing", weight: 0.7 },
      { attribute: "vision", weight: 0.3 },
    ],
  },
  {
    id: "dribbling-slalom",
    title: "Dribbling Slalom",
    icon: "🪄",
    instructions: "Dribble through 8 cones set 1 yard apart. Time how long it takes, best of 3.",
    inputLabel: "Best time",
    inputUnit: "seconds",
    inputType: "time",
    min: 4,
    max: 30,
    score: (raw) => clamp(90 - (raw - 6) * 4, 20, 90),
    targets: [
      { attribute: "dribbling", weight: 0.6 },
      { attribute: "agility", weight: 0.4 },
    ],
  },
  {
    id: "sprint",
    title: "Sprint Test",
    icon: "⚡",
    instructions: "Sprint 20 yards from a standing start. Time it, best of 3 attempts.",
    inputLabel: "Best time",
    inputUnit: "seconds",
    inputType: "time",
    min: 2,
    max: 8,
    score: (raw) => clamp(90 - (raw - 2.6) * 25, 20, 90),
    targets: [
      { attribute: "acceleration", weight: 0.6 },
      { attribute: "sprint_speed", weight: 0.4 },
    ],
  },
  {
    id: "endurance",
    title: "Endurance",
    icon: "🫁",
    instructions: "Jog or run continuously at a steady pace for as long as you can hold good form.",
    inputLabel: "Time held",
    inputUnit: "minutes",
    inputType: "count",
    min: 0,
    max: 30,
    score: (raw) => clamp(20 + raw * 3, 20, 90),
    targets: [
      { attribute: "stamina", weight: 0.75 },
      { attribute: "balance", weight: 0.25 },
    ],
  },
  {
    id: "weak-foot",
    title: "Weak Foot Test",
    icon: "🦶",
    instructions: "Using only your weak foot, take 10 shots or passes at a target. Count clean successes.",
    inputLabel: "Clean successes",
    inputUnit: "out of 10",
    inputType: "count",
    min: 0,
    max: 10,
    score: (raw) => clamp(20 + raw * 6, 20, 80),
    targets: [
      { attribute: "finishing", weight: 0.6 },
      { attribute: "shot_power", weight: 0.4 },
    ],
  },
  {
    id: "first-touch",
    title: "First Touch Under Pressure",
    icon: "🧊",
    instructions: "Have someone pass to you firmly while standing close behind you. Count clean controls out of 10.",
    inputLabel: "Clean controls",
    inputUnit: "out of 10",
    inputType: "count",
    min: 0,
    max: 10,
    score: (raw) => clamp(20 + raw * 6.5, 20, 85),
    targets: [
      { attribute: "composure", weight: 0.6 },
      { attribute: "ball_control", weight: 0.4 },
    ],
  },
  {
    id: "soccer-iq",
    title: "Soccer IQ Quiz",
    icon: "🧠",
    instructions: "Answer 5 quick game-reading questions in the Soccer IQ Quiz below.",
    inputLabel: "Correct answers",
    inputUnit: "out of 5",
    inputType: "quiz",
    min: 0,
    max: 5,
    score: (raw) => clamp(20 + raw * 14, 20, 90),
    targets: [
      { attribute: "soccer_iq", weight: 0.75 },
      { attribute: "vision", weight: 0.25 },
    ],
  },
];

export const onboardingQuizQuestions = [
  {
    question: "What should a CAM do before receiving a pass under pressure?",
    options: ["Close their eyes", "Scan over both shoulders first", "Immediately turn no matter what", "Wait for a shout"],
    correctIndex: 1,
  },
  {
    question: "What is a half-turn?",
    options: ["A full spin with the ball", "Receiving across your body to face forward", "A type of throw-in", "A defensive drill"],
    correctIndex: 1,
  },
  {
    question: "Where should a CAM generally position themselves?",
    options: ["Next to the goalkeeper", "On the touchline", "Between the midfield and defensive lines", "Behind the last defender"],
    correctIndex: 2,
  },
  {
    question: "What does a defensive midfielder mainly do?",
    options: ["Score as many goals as possible", "Screen the defense and win the ball back", "Stay on the goal line", "Only take corners"],
    correctIndex: 1,
  },
  {
    question: "Why play a through ball into space instead of to a runner's feet?",
    options: ["It looks better", "So the runner can attack it at full speed", "It's required by the rules", "It makes no difference"],
    correctIndex: 1,
  },
];
