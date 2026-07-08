import { Drill } from "@/lib/types";

export const drills: Drill[] = [
  // ---------- TECHNICAL ----------
  {
    id: "half-turn-receiving",
    name: "Half Turn Receiving",
    nameEs: "Giro orientado",
    category: "Technical",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "1 ball, 4 cones",
    purpose:
      "Allows a CAM to receive facing forward instead of losing the ball under pressure — the foundation of playing between the lines.",
    instructions: [
      "Scan over both shoulders before the ball arrives",
      "Open your body angle so you can see the whole pitch",
      "Receive across your body with the back foot",
      "Turn into the open space you scanned for",
      "Accelerate for 2-3 touches before slowing down",
    ],
    commonMistakes: [
      "Receiving square to the ball instead of at an angle",
      "Forgetting to scan before the ball arrives",
      "Taking a heavy first touch that kills the turn",
    ],
    proApplication:
      "Used constantly by Kevin De Bruyne and Jude Bellingham to escape pressure in midfield and immediately face the opponent's goal.",
    statGains: { ball_control: 1, vision: 1, soccer_iq: 1 },
    xp: 40,
  },
  {
    id: "first-touch-cushion",
    name: "First Touch Cushioning",
    nameEs: "Primer toque de amortiguación",
    category: "Technical",
    difficulty: "Beginner",
    durationMinutes: 15,
    equipment: "1 ball, a wall or rebounder",
    purpose:
      "Builds a soft, controlled first touch so the ball dies close to your feet instead of bouncing away from pressure.",
    instructions: [
      "Pass the ball firmly against a wall or rebounder",
      "Relax the receiving foot on contact — don't stab at it",
      "Let the ball die within one small step of your body",
      "Alternate strong foot and weak foot every 10 reps",
      "Add movement: receive while jogging laterally",
    ],
    commonMistakes: [
      "Tense ankle on contact, causing the ball to bounce away",
      "Only practicing with the strong foot",
      "Standing still instead of receiving on the move",
    ],
    proApplication:
      "Elite number 10s control 90%+ of passes in one touch under pressure because the ball never gets away from their feet.",
    statGains: { ball_control: 2, confidence: 1 },
    xp: 35,
  },
  {
    id: "weak-foot-repetitions",
    name: "Weak Foot Repetitions",
    nameEs: "Repeticiones de pierna mala",
    category: "Technical",
    difficulty: "Beginner",
    durationMinutes: 20,
    equipment: "1 ball, 6 cones",
    purpose:
      "Closes the gap between your strong and weak foot so defenders can't force you one direction.",
    instructions: [
      "Dribble through a cone line using only your weak foot",
      "Pass against a wall 20 times using only your weak foot",
      "Take 10 shots on an empty goal with your weak foot",
      "Finish with 5 weak-foot first-touch finishes from a rolled pass",
    ],
    commonMistakes: [
      "Rushing reps instead of controlling quality",
      "Avoiding weak-foot shooting because it feels uncomfortable",
      "Skipping this drill on tired days — consistency is the point",
    ],
    proApplication:
      "A genuine two-footed CAM is far harder to press or show down one side, which is exactly why scouts flag it early.",
    statGains: { dribbling: 1, finishing: 1, confidence: 1 },
    xp: 40,
  },
  {
    id: "passing-vision",
    name: "Passing Range & Vision",
    nameEs: "Visión de juego",
    category: "Technical",
    difficulty: "Intermediate",
    durationMinutes: 25,
    equipment: "1 ball, 4 targets or cones, a partner if possible",
    purpose:
      "Develops the ability to see and execute the killer pass, not just the safe one.",
    instructions: [
      "Set 4 targets at short, medium, long, and diagonal distances",
      "Scan before every pass to identify the furthest available target",
      "Play 20 passes rotating through all 4 targets",
      "Add a defender or cone 'shadow' to simulate pressure",
      "Finish with 10 first-time passes off a bouncing ball",
    ],
    commonMistakes: [
      "Always choosing the closest, safest option",
      "Passing without scanning first",
      "Poor weight of pass — too soft or too hard for the receiver",
    ],
    proApplication:
      "This is the technical base behind every through ball and line-breaking pass a number 10 plays in a match.",
    statGains: { short_passing: 1, vision: 2 },
    xp: 40,
  },
  {
    id: "dribbling-tight-space",
    name: "Dribbling in Tight Spaces",
    nameEs: "Regate en espacio reducido",
    category: "Technical",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "1 ball, 8 cones set 1 yard apart",
    purpose:
      "Trains close control and quick change of direction for the tight central areas a CAM operates in.",
    instructions: [
      "Set cones 1 yard apart in a tight grid",
      "Dribble through using only small, quick touches",
      "Add a body feint (hip drop or step-over) at every second cone",
      "Increase speed each round without losing control",
      "Finish with a burst of acceleration out of the grid",
    ],
    commonMistakes: [
      "Touches too big for the tight space",
      "Feints with no real change of pace after",
      "Looking down at the ball instead of scanning ahead",
    ],
    proApplication:
      "This is exactly the skill that lets a number 10 escape a crowded midfield and open up the pitch.",
    statGains: { dribbling: 1, agility: 1, ball_control: 1 },
    xp: 40,
  },
  {
    id: "receiving-under-pressure",
    name: "Receiving Under Pressure",
    nameEs: "Recibir bajo presión",
    category: "Technical",
    difficulty: "Advanced",
    durationMinutes: 25,
    equipment: "1 ball, a partner or rebounder acting as a passive defender",
    purpose:
      "Simulates real match pressure so your first touch and decision-making hold up when a defender is tight to your back.",
    instructions: [
      "Have a partner stand close behind you as you receive",
      "Scan before the ball arrives to know where the pressure is",
      "Use your body to shield the ball on first touch",
      "Choose between turning, laying it off, or protecting and waiting",
      "Repeat with the defender applying more pressure each round",
    ],
    commonMistakes: [
      "Panicking and rushing the first touch",
      "Not using your body to shield the ball",
      "Only practicing this drill with no real pressure applied",
    ],
    proApplication:
      "This is the single biggest technical gap for late-starting players — closing it is what makes a CAM reliable in tight Liga MX midfields.",
    statGains: { composure: 2, ball_control: 1 },
    xp: 45,
  },
  {
    id: "shooting-power-accuracy",
    name: "Shooting: Power & Accuracy",
    nameEs: "Definición: potencia y precisión",
    category: "Technical",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "1 ball, a goal, cones for target zones",
    purpose:
      "Builds a reliable, accurate strike from range — a key weapon for a creative midfielder arriving late into the box.",
    instructions: [
      "Mark the four corners of the goal with cones",
      "Strike 5 balls at each corner from the edge of the box",
      "Focus on locking your ankle and following through toward the target",
      "Add a moving ball (rolled or bouncing) for the second set",
      "Finish with 10 first-time shots from a played pass",
    ],
    commonMistakes: [
      "Leaning back on contact, sending shots over the bar",
      "Placing standing foot too far from the ball",
      "Only shooting stationary balls, never moving ones",
    ],
    proApplication:
      "Long-range strikes from midfield are a signature De Bruyne and Bellingham weapon that turns games in a single moment.",
    statGains: { finishing: 1, shot_power: 1, long_shots: 1 },
    xp: 40,
  },

  // ---------- CAM ACADEMY ----------
  {
    id: "finding-pockets",
    name: "Finding Pockets of Space",
    nameEs: "Encontrar espacios entre líneas",
    category: "CAM Academy",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "4 cones to mark opposing 'lines', 1 ball",
    purpose:
      "Trains the classic number 10 skill of finding the gap between the opponent's midfield and defensive lines.",
    instructions: [
      "Set two cone lines 10 yards apart to represent opposition lines",
      "Practice drifting into the gap between the lines before receiving",
      "Check your shoulder to see the gap before movement, not after",
      "Receive on the half-turn described in Half Turn Receiving",
      "Repeat movement patterns: diagonal, straight, and delayed runs",
    ],
    commonMistakes: [
      "Standing still in the pocket instead of arriving with timing",
      "Drifting into space too early, letting a marker follow",
      "Not checking shoulders before the pass is played",
    ],
    proApplication:
      "This is the exact movement Kevin De Bruyne and classic Mexican number 10s use to receive facing goal in the most dangerous area of the pitch.",
    statGains: { soccer_iq: 2, vision: 1 },
    xp: 45,
  },
  {
    id: "playing-between-lines",
    name: "Playing Between the Lines",
    nameEs: "Jugar entre líneas",
    category: "CAM Academy",
    difficulty: "Advanced",
    durationMinutes: 25,
    equipment: "6 cones, 1 ball, a partner if possible",
    purpose:
      "Combines receiving, scanning, and passing so you can consistently link defense to attack from central pockets.",
    instructions: [
      "Set up a small central zone bordered by cones on both sides",
      "Receive in the zone, scan, and release the ball within 2 touches",
      "Alternate between playing forward, sideways, and back depending on pressure",
      "Add a passive defender to increase decision-making speed",
      "Track how many of your releases are 'progressive' (move the ball forward)",
    ],
    commonMistakes: [
      "Holding the ball too long in a pressed central zone",
      "Always playing safe sideways passes instead of forward ones",
      "Not resetting body shape before the next action",
    ],
    proApplication:
      "This is the core job description of a number 10: receive between the lines and turn defense into attack in one or two touches.",
    statGains: { vision: 1, short_passing: 1, soccer_iq: 1 },
    xp: 45,
  },
  {
    id: "scanning-habit",
    name: "Scanning Habit Builder",
    nameEs: "Hábito de escaneo",
    category: "CAM Academy",
    difficulty: "Beginner",
    durationMinutes: 15,
    equipment: "1 ball, a partner (or phone timer)",
    purpose:
      "Builds the constant head-check habit that separates a CAM who plays with information from one who guesses.",
    instructions: [
      "Have a partner hold up 1-3 fingers randomly behind you",
      "Check over your shoulder every 2-3 seconds while jogging in place",
      "Call out the number shown without stopping your movement",
      "Progress to doing this while receiving and controlling a ball",
      "Track how many scans you complete in a 5-minute block",
    ],
    commonMistakes: [
      "Only scanning once before receiving instead of continuously",
      "Scanning but not actually using the information to decide faster",
      "Stopping movement to scan instead of scanning on the move",
    ],
    proApplication:
      "Top number 10s scan 5-8 times per minute — it's the single most trainable habit that separates good and great creative players.",
    statGains: { soccer_iq: 2, vision: 1 },
    xp: 35,
  },
  {
    id: "creating-chances",
    name: "Creating Chances: Final Third Decisions",
    nameEs: "Creación de ocasiones",
    category: "CAM Academy",
    difficulty: "Advanced",
    durationMinutes: 25,
    equipment: "1 ball, a goal, 4 cones to mark the box",
    purpose:
      "Trains the decision tree a CAM needs in the final third: through ball, cutback, shot, or one-two.",
    instructions: [
      "Set up a mini attacking scenario with a cone 'defender' and a target runner",
      "Practice all four options in sequence: through ball, cutback, shot, one-two",
      "React to which option is 'on' rather than picking the same one every time",
      "Time your release so the runner isn't caught offside",
      "Finish each rep by evaluating out loud why you chose that option",
    ],
    commonMistakes: [
      "Defaulting to the same decision every time regardless of the picture",
      "Delaying the release so the defender recovers",
      "Not considering the runner's timing before playing the ball",
    ],
    proApplication:
      "Chance creation is the number one stat scouts track for a number 10 — it's the difference between a good and a decisive player.",
    statGains: { vision: 2, finishing: 1 },
    xp: 50,
  },
  {
    id: "through-balls",
    name: "Through Balls & Line-Breaking Passes",
    nameEs: "Pases filtrados",
    category: "CAM Academy",
    difficulty: "Advanced",
    durationMinutes: 20,
    equipment: "1 ball, cones to mark a defensive line, a target runner",
    purpose:
      "Trains the weight, timing, and disguise needed to split a defensive line with a single pass.",
    instructions: [
      "Set a cone line to represent the offside line",
      "Have a runner time a run in behind the line",
      "Play the pass into the space ahead of the runner, not to their feet",
      "Practice disguising the pass with your body shape and eyes",
      "Repeat with the runner varying their timing to train pass weight",
    ],
    commonMistakes: [
      "Playing the ball to the runner's feet instead of into space",
      "Telegraphing the pass with an obvious look",
      "Wrong weight — too heavy (offside) or too soft (intercepted)",
    ],
    proApplication:
      "The through ball is the signature CAM weapon — De Bruyne and Bellingham both average multiple line-breaking passes per match.",
    statGains: { vision: 1, short_passing: 1, crossing: 1 },
    xp: 45,
  },
  {
    id: "one-touch-combinations",
    name: "One-Touch Combinations",
    nameEs: "Paredes y combinaciones",
    category: "CAM Academy",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "1 ball, a partner or rebounder, 2 cones",
    purpose:
      "Builds the quick give-and-go combination play that unlocks organized defenses in tight areas.",
    instructions: [
      "Play a one-two (pared) with a partner or rebounder around a cone 'defender'",
      "Focus on the first pass being weighted for an easy return",
      "Move immediately after passing — never pass and stand still",
      "Receive the return pass in stride, not stationary",
      "Increase speed and reduce space each round",
    ],
    commonMistakes: [
      "Standing still after playing the first pass",
      "First pass too hard for a clean one-touch return",
      "Receiving the return pass flat-footed",
    ],
    proApplication:
      "One-touch combination play is how technically limited late-starters can still beat defenders — through teamwork, not just individual skill.",
    statGains: { short_passing: 1, agility: 1, soccer_iq: 1 },
    xp: 40,
  },
  {
    id: "timing-runs",
    name: "Timing Runs & Breaking Lines",
    nameEs: "Timing de desmarques",
    category: "CAM Academy",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "4 cones to mark a defensive line, 1 ball",
    purpose:
      "Trains the late, disguised run that arrives in the box at the right moment instead of too early.",
    instructions: [
      "Start your run from behind or beside the cone 'defensive line'",
      "Delay the sprint until the passer's body shows they're ready to play",
      "Time the run to arrive just as the ball does, not before",
      "Vary the angle of the run: straight, curved, and checking back first",
      "Finish each rep with a shot or first-touch finish",
    ],
    commonMistakes: [
      "Sprinting too early and going offside",
      "Making the same predictable run every time",
      "Arriving at the ball rather than the ball arriving to you",
    ],
    proApplication:
      "A number 10 who also times late runs into the box becomes a genuine goal threat, not just a creator.",
    statGains: { soccer_iq: 1, acceleration: 1, finishing: 1 },
    xp: 40,
  },
  {
    id: "pressing-triggers",
    name: "Pressing Triggers",
    nameEs: "Disparadores de presión",
    category: "CAM Academy",
    difficulty: "Intermediate",
    durationMinutes: 20,
    equipment: "Cones to mark a small pressing zone, a partner",
    purpose:
      "Teaches when and how a CAM should press to win the ball back high up the pitch, not just track back.",
    instructions: [
      "Identify pressing triggers: a heavy touch, a backward pass, a slow turn",
      "Practice exploding into a sprint the instant a trigger appears",
      "Angle your press to cut off the easiest passing option, not run straight at the ball",
      "Recover into position if the press is beaten",
      "Repeat until the reaction to triggers becomes automatic",
    ],
    commonMistakes: [
      "Pressing without cutting off a passing lane first",
      "Reacting late to a clear pressing trigger",
      "Sprinting straight at the ball carrier with no angle",
    ],
    proApplication:
      "Modern number 10s are judged on work rate off the ball as much as creativity on it — this closes that gap.",
    statGains: { stamina: 1, defensive_awareness: 1, soccer_iq: 1 },
    xp: 40,
  },

  // ---------- FITNESS ----------
  {
    id: "leg-strength-circuit",
    name: "Leg Strength Circuit",
    category: "Fitness",
    difficulty: "Intermediate",
    durationMinutes: 30,
    equipment: "Bodyweight, optional resistance band",
    purpose:
      "Builds the lower-body strength needed to hold off defenders and strike the ball with more power.",
    instructions: [
      "3 sets of 12 bodyweight squats",
      "3 sets of 10 walking lunges per leg",
      "3 sets of 12 single-leg Romanian deadlifts per leg",
      "3 sets of 15-second wall sits",
      "Cool down with 5 minutes of light stretching",
    ],
    commonMistakes: [
      "Rushing reps instead of controlling the movement",
      "Skipping the single-leg work, which builds real match strength",
      "No warm-up before loading the legs",
    ],
    proApplication:
      "Lower-body strength is the base of every duel, sprint, and shot a midfielder makes over 90 minutes.",
    statGains: { strength: 2, balance: 1 },
    xp: 40,
  },
  {
    id: "explosiveness-plyo",
    name: "Explosiveness & Plyometrics",
    category: "Fitness",
    difficulty: "Advanced",
    durationMinutes: 25,
    equipment: "Open space, optional low cones",
    purpose:
      "Develops first-step acceleration — the difference between beating a defender to the ball or not.",
    instructions: [
      "3 sets of 8 broad jumps, resetting fully between reps",
      "3 sets of 6 lateral bounds per side",
      "4 sets of 10-yard sprints from a standing start",
      "3 sets of 5 low-cone hops for reactive quickness",
      "Full recovery between sets — quality over fatigue",
    ],
    commonMistakes: [
      "Training explosiveness while already fatigued, which trains the wrong pattern",
      "Not resetting balance fully between jumps",
      "Skipping the standing-start sprints, which mirror real match acceleration",
    ],
    proApplication:
      "First-step quickness is what lets a CAM win the race into the pocket of space before a marker closes it down.",
    statGains: { acceleration: 2, sprint_speed: 1 },
    xp: 45,
  },
  {
    id: "conditioning-recovery",
    name: "Match Conditioning & Recovery",
    category: "Fitness",
    difficulty: "Intermediate",
    durationMinutes: 30,
    equipment: "Open space or track",
    purpose:
      "Builds the repeated-sprint endurance needed to still be sharp in the 80th minute, plus active recovery habits.",
    instructions: [
      "8 rounds of 30 seconds hard running, 30 seconds walk recovery",
      "5 minutes steady jog to bring heart rate down",
      "10 minutes full-body mobility and stretching",
      "Hydrate and refuel with a balanced meal within the hour",
      "Prioritize 8+ hours of sleep the same night",
    ],
    commonMistakes: [
      "Skipping the cool-down and mobility work",
      "Not fueling or hydrating properly afterward",
      "Treating recovery as optional instead of part of training",
    ],
    proApplication:
      "Repeated-sprint conditioning is exactly what lets creative players stay involved in play for the full 90 minutes.",
    statGains: { stamina: 2, balance: 1 },
    xp: 40,
  },
];

export const attributeLabels: Record<string, string> = {
  acceleration: "Acceleration",
  sprint_speed: "Sprint Speed",
  finishing: "Finishing",
  shot_power: "Shot Power",
  long_shots: "Long Shots",
  short_passing: "Short Passing",
  vision: "Vision",
  crossing: "Crossing",
  ball_control: "Ball Control",
  dribbling: "Dribbling",
  agility: "Agility",
  interceptions: "Interceptions",
  defensive_awareness: "Defensive Awareness",
  strength: "Strength",
  stamina: "Stamina",
  balance: "Balance",
  soccer_iq: "Soccer IQ",
  composure: "Composure",
  confidence: "Confidence",
};

export const categoryGroups: { key: string; label: string; icon: string; attrs: string[] }[] = [
  { key: "pace", label: "Pace", icon: "⚡", attrs: ["acceleration", "sprint_speed"] },
  { key: "shooting", label: "Shooting", icon: "🎯", attrs: ["finishing", "shot_power", "long_shots"] },
  { key: "passing", label: "Passing", icon: "🎨", attrs: ["short_passing", "vision", "crossing"] },
  { key: "dribbling", label: "Dribbling", icon: "🪄", attrs: ["ball_control", "dribbling", "agility"] },
  { key: "defending", label: "Defending", icon: "🛡️", attrs: ["interceptions", "defensive_awareness"] },
  { key: "physical", label: "Physical", icon: "💪", attrs: ["strength", "stamina", "balance"] },
  { key: "mental", label: "Mental", icon: "🧠", attrs: ["soccer_iq", "composure", "confidence"] },
];
