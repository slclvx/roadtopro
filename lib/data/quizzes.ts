export type QuizQuestion = {
  id: string;
  category: "Beginner" | "Intermediate" | "Advanced";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    category: "Beginner",
    question: "What does a defensive midfielder primarily do?",
    options: [
      "Score as many goals as possible",
      "Screen the defense and win the ball back",
      "Stay on the goal line at all times",
      "Only take corner kicks",
    ],
    correctIndex: 1,
    explanation: "A defensive midfielder screens the back line, breaks up attacks, and recycles possession simply and safely.",
  },
  {
    id: "q2",
    category: "Beginner",
    question: "Where should a CAM generally position themselves?",
    options: [
      "Directly next to the goalkeeper",
      "On the touchline at all times",
      "Between the opponent's midfield and defensive lines",
      "Behind the last defender",
    ],
    correctIndex: 2,
    explanation: "The number 10 lives in the pockets of space between the opponent's midfield and defensive lines.",
  },
  {
    id: "q3",
    category: "Beginner",
    question: "What is the purpose of scanning before receiving the ball?",
    options: [
      "To look impressive to the crowd",
      "To gather information so you can decide faster once the ball arrives",
      "It has no real purpose",
      "To find the referee",
    ],
    correctIndex: 1,
    explanation: "Scanning gathers information about space, pressure, and options before the ball arrives, so your first touch can be decisive.",
  },
  {
    id: "q4",
    category: "Intermediate",
    question: "What should a CAM do before receiving a pass under pressure?",
    options: [
      "Close their eyes and hope for the best",
      "Scan over both shoulders to know where the pressure and space are",
      "Immediately turn regardless of what's behind them",
      "Wait for a teammate to shout instructions",
    ],
    correctIndex: 1,
    explanation: "Scanning before the ball arrives tells you whether to turn, lay it off, or shield and wait — deciding blind is how the ball gets lost.",
  },
  {
    id: "q5",
    category: "Intermediate",
    question: "What is a half-turn in soccer?",
    options: [
      "A full 360-degree spin with the ball",
      "Receiving the ball across your body to face forward instead of receiving square-on",
      "A type of throw-in technique",
      "A defensive marking pattern",
    ],
    correctIndex: 1,
    explanation: "A half-turn (giro orientado) lets a player receive across their body and turn to face forward, escaping pressure instead of getting stuck facing their own goal.",
  },
  {
    id: "q6",
    category: "Intermediate",
    question: "Why is a through ball played into space rather than to a runner's feet?",
    options: [
      "It looks more stylish",
      "So the runner can keep their speed and attack the space in stride",
      "Feet passes are illegal in the final third",
      "It doesn't matter where it's played",
    ],
    correctIndex: 1,
    explanation: "A pass into space lets the runner attack it at full speed, whereas a pass to feet forces them to slow down and check their run.",
  },
  {
    id: "q7",
    category: "Intermediate",
    question: "What's the main benefit of a one-touch combination (pared)?",
    options: [
      "It uses less energy than dribbling",
      "It breaks down organized defenses quickly in tight areas",
      "It's required by the laws of the game",
      "It only works in open space",
    ],
    correctIndex: 1,
    explanation: "Quick give-and-go combinations unlock compact defenses faster than trying to dribble past multiple markers.",
  },
  {
    id: "q8",
    category: "Advanced",
    question: "A CAM receives in a pocket of space with a defender closing in from behind. What's the priority?",
    options: [
      "Turn immediately without checking what's behind",
      "Shield the ball, assess the picture, then decide to turn, lay off, or hold",
      "Pass backward automatically every time",
      "Take a shot regardless of distance",
    ],
    correctIndex: 1,
    explanation: "Shielding buys time to assess before committing — turning blind into a defender is how possession gets lost in a dangerous area.",
  },
  {
    id: "q9",
    category: "Advanced",
    question: "What separates a 'pressing trigger' from just chasing the ball?",
    options: [
      "There's no real difference",
      "A trigger (heavy touch, backward pass, slow turn) tells you exactly when to explode into a press with a clear angle",
      "Pressing triggers only apply to goalkeepers",
      "Triggers mean pressing constantly with no plan",
    ],
    correctIndex: 1,
    explanation: "Reading triggers means pressing at the right moment with an angle that cuts off the easiest pass, not just running at the ball randomly.",
  },
  {
    id: "q10",
    category: "Advanced",
    question: "In the final third, what usually decides whether a CAM should play the through ball, cutback, or shot?",
    options: [
      "Always pick the through ball no matter what",
      "Whichever option is actually 'on' based on the runner's timing, the defender's position, and the angle",
      "The CAM's personal preference every single time",
      "It should be the same choice in every situation",
    ],
    correctIndex: 1,
    explanation: "Elite creators react to what the defense gives them rather than forcing the same decision — reading the picture each time is what chance creation is built on.",
  },
];
