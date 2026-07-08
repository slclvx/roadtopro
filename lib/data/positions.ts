export type Position = {
  id: string;
  name: string;
  nameEs: string;
  role: string;
  responsibilities: string[];
  keySkills: string[];
  commonMistakes: string[];
  playersToStudy: string[];
};

export const positions: Position[] = [
  {
    id: "goalkeeper",
    name: "Goalkeeper",
    nameEs: "Portero",
    role: "The last line of defense and the first pass of every attack.",
    responsibilities: ["Shot stopping", "Commanding the box on crosses", "Distribution to start attacks", "Organizing the defensive line"],
    keySkills: ["Reflexes", "Positioning", "Footwork", "Communication"],
    commonMistakes: ["Standing too far off the line", "Poor communication with defenders", "Rushed distribution under pressure"],
    playersToStudy: ["Alisson Becker", "Ederson"],
  },
  {
    id: "defender",
    name: "Defender (Center Back)",
    nameEs: "Defensa central",
    role: "Protects the goal, wins aerial and ground duels, and starts attacks with the first pass.",
    responsibilities: ["Marking attackers", "Winning headers and tackles", "Covering space behind the fullbacks", "Playing out from the back"],
    keySkills: ["Defensive awareness", "Strength", "Passing range", "Reading the game"],
    commonMistakes: ["Diving into tackles instead of jockeying", "Poor positioning on crosses", "Losing focus when the ball is far away"],
    playersToStudy: ["Virgil van Dijk", "Éder Militão"],
  },
  {
    id: "fullback",
    name: "Fullback",
    nameEs: "Lateral",
    role: "Defends the wide areas and provides width in attack, often overlapping the winger.",
    responsibilities: ["Defending 1v1 out wide", "Overlapping runs", "Crossing", "Recovering back into shape"],
    keySkills: ["Stamina", "Pace", "Crossing", "Defensive awareness"],
    commonMistakes: ["Getting caught too high up the pitch", "Poor recovery runs after attacking", "Predictable overlap timing"],
    playersToStudy: ["Trent Alexander-Arnold", "Alphonso Davies"],
  },
  {
    id: "defensive-midfielder",
    name: "Defensive Midfielder",
    nameEs: "Mediocentro defensivo",
    role: "Screens the back line, breaks up opposition attacks, and recycles possession.",
    responsibilities: ["Screening the defense", "Winning the ball back", "Simple, safe distribution", "Covering for fullbacks pushing forward"],
    keySkills: ["Interceptions", "Positioning", "Composure under pressure", "Short passing"],
    commonMistakes: ["Diving into unnecessary challenges", "Ball-watching instead of scanning", "Overplaying in dangerous areas"],
    playersToStudy: ["Rodri", "Casemiro"],
  },
  {
    id: "central-midfielder",
    name: "Central Midfielder",
    nameEs: "Centrocampista",
    role: "The link between defense and attack — box-to-box coverage and tempo control.",
    responsibilities: ["Connecting defense to attack", "Covering ground box-to-box", "Supporting both phases of play", "Setting tempo"],
    keySkills: ["Stamina", "Passing", "Soccer IQ", "Balance of attack and defense"],
    commonMistakes: ["Neglecting defensive responsibilities when going forward", "Poor tempo control — too rushed or too slow", "Weak spatial awareness"],
    playersToStudy: ["Jude Bellingham", "Frenkie de Jong"],
  },
  {
    id: "cam",
    name: "CAM / Mediapunta",
    nameEs: "Mediapunta",
    role: "The creative hub — receives between the lines and turns defense into attack.",
    responsibilities: ["Finding pockets of space", "Creating chances", "Through balls", "Late runs into the box"],
    keySkills: ["Vision", "Ball control", "Scanning", "Composure"],
    commonMistakes: ["Standing still in the pocket instead of arriving with timing", "Forcing the killer pass instead of the simple one", "Neglecting the defensive/pressing side of the role"],
    playersToStudy: ["Kevin De Bruyne", "Jude Bellingham"],
  },
  {
    id: "winger",
    name: "Winger",
    nameEs: "Extremo",
    role: "Attacks the width of the pitch, beats defenders 1v1, and delivers into the box.",
    responsibilities: ["Beating fullbacks 1v1", "Crossing or cutting inside", "Tracking back defensively", "Stretching the play"],
    keySkills: ["Pace", "Dribbling", "Crossing", "Finishing"],
    commonMistakes: ["Overusing the same move every time", "Not tracking back", "Crossing too early before beating the fullback"],
    playersToStudy: ["Vinícius Júnior", "Bukayo Saka"],
  },
  {
    id: "striker",
    name: "Striker",
    nameEs: "Delantero",
    role: "The primary goal threat, leading the line and finishing chances.",
    responsibilities: ["Finishing chances", "Movement in the box", "Holding up play", "Pressing the first defender"],
    keySkills: ["Finishing", "Movement/timing of runs", "Composure", "First touch under pressure"],
    commonMistakes: ["Static movement in the box", "Rushing finishes instead of placing them", "Not pressing to trigger the team's defensive shape"],
    playersToStudy: ["Erling Haaland", "Harry Kane"],
  },
];
