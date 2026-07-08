export type ScenarioOption = {
  label: string;
  outcome: string;
};

export type MatchScenario = {
  id: string;
  situation: string;
  options: ScenarioOption[];
  correctIndex: number;
  explanation: string;
};

export const matchScenarios: MatchScenario[] = [
  {
    id: "s1",
    situation:
      "You receive the ball in midfield. A defender is closing in from behind. A teammate is making a run into space ahead of you.",
    options: [
      { label: "Turn immediately without looking", outcome: "You get dispossessed as the defender was already tight to your back." },
      { label: "Protect the ball and pass backward", outcome: "Safe, but you give up the attacking momentum your teammate's run created." },
      { label: "Use a half-turn and attack the space", outcome: "You escape the pressure facing forward and can release the run in stride." },
    ],
    correctIndex: 2,
    explanation:
      "Since you scanned and know a teammate is running into space, the half-turn lets you face forward and use that run immediately — the highest-value option here.",
  },
  {
    id: "s2",
    situation:
      "You're in the box with a defender goal-side of you and the goalkeeper slightly off their line. A teammate is unmarked at the back post.",
    options: [
      { label: "Shoot near-post", outcome: "The angle is tight with the defender goal-side — a low-percentage attempt." },
      { label: "Square pass to the unmarked teammate at the back post", outcome: "A simple tap-in for your teammate — the highest-percentage option." },
      { label: "Try an extra touch to create separation", outcome: "The extra touch gives the defense time to recover and block the chance." },
    ],
    correctIndex: 1,
    explanation:
      "With a teammate unmarked and in a better position, the simple square ball is almost always the right read over forcing a low-percentage shot.",
  },
  {
    id: "s3",
    situation:
      "Your team just lost the ball in the opponent's half. You're the nearest player to the ball carrier, who has just taken a heavy touch.",
    options: [
      { label: "Jog back into a defensive shape", outcome: "The heavy touch was a clear pressing trigger you let go — the opponent has time to build an attack." },
      { label: "Press immediately, cutting off the easiest passing lane", outcome: "You win the ball back high up the pitch in a dangerous area." },
      { label: "Stand off and wait to see what happens", outcome: "The ball carrier recovers control and finds an easy pass forward." },
    ],
    correctIndex: 1,
    explanation:
      "A heavy touch is a textbook pressing trigger — reacting immediately with the right angle is how modern number 10s win the ball back in advanced areas.",
  },
  {
    id: "s4",
    situation:
      "Your team is defending a corner. The ball is cleared to you just outside your own box.",
    options: [
      { label: "Try an ambitious first-time volley toward the opponent's goal", outcome: "Extremely low percentage with your team still recovering shape — high risk for little reward." },
      { label: "Take a touch, look up, and play a simple pass to relieve pressure", outcome: "Safely starts a controlled transition while your team resets shape." },
      { label: "Dribble straight through the crowd of players", outcome: "You lose the ball in a dangerous area right in front of your own goal." },
    ],
    correctIndex: 1,
    explanation:
      "Right after defending a set piece, the priority is a clean, simple release — not a high-risk moment of individual skill.",
  },
  {
    id: "s5",
    situation:
      "You've beaten your marker with a half-turn and are now facing an organized back four with no obvious pass on.",
    options: [
      { label: "Force a through ball into a covered lane", outcome: "The pass gets intercepted since no lane was actually open." },
      { label: "Slow down, hold possession, and shift the point of attack", outcome: "You buy time for teammates to rotate and create a new angle." },
      { label: "Panic and pass backward all the way to the goalkeeper", outcome: "Safe but gives up all the space you just won." },
    ],
    correctIndex: 1,
    explanation:
      "When nothing is on, patience and shifting the ball to change the picture is more valuable than forcing a pass that isn't really there.",
  },
];
