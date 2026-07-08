export type Rule = {
  id: string;
  name: string;
  nameEs: string;
  summary: string;
  details: string[];
  camRelevance: string;
};

export const rules: Rule[] = [
  {
    id: "offside",
    name: "Offside",
    nameEs: "Fuera de juego",
    summary:
      "You're offside if you're nearer the goal line than both the ball and the second-last defender when a teammate plays the ball to you.",
    details: [
      "Only matters at the moment the ball is played, not when you receive it",
      "You can't be offside in your own half",
      "Not offside if you're level with the second-last defender",
      "Not offside from a throw-in, goal kick, or corner",
    ],
    camRelevance:
      "As a CAM you'll constantly be the one playing the through ball — timing it so your striker is level or behind the defensive line is your responsibility, not just theirs.",
  },
  {
    id: "fouls",
    name: "Fouls",
    nameEs: "Faltas",
    summary:
      "A foul is illegal contact or dangerous play against an opponent — the referee awards a free kick to the other team.",
    details: [
      "Common fouls: tripping, pushing, holding, charging recklessly",
      "Fouls inside your own box give away a penalty",
      "Advantage can be played if stopping wouldn't help the fouled team",
    ],
    camRelevance:
      "Drawing fouls in dangerous areas is a real CAM skill — shielding the ball under pressure often earns a free kick in a shooting position.",
  },
  {
    id: "cards",
    name: "Cards",
    nameEs: "Tarjetas",
    summary:
      "Yellow cards are a caution; a second yellow or a straight red sends a player off for the rest of the match.",
    details: [
      "Yellow: reckless fouls, dissent, persistent fouling, unsporting behavior",
      "Red: serious foul play, violent conduct, denying an obvious goal-scoring chance",
      "A sent-off player's team plays a man down for the rest of the game",
    ],
    camRelevance:
      "Composure matters here — an early yellow changes how hard you can press or tackle back for the rest of the match.",
  },
  {
    id: "free-kicks",
    name: "Free Kicks",
    nameEs: "Tiros libres",
    summary:
      "Awarded after a foul; direct free kicks can be shot straight at goal, indirect ones must touch another player first.",
    details: [
      "Opponents must stand at least 10 yards (9.15m) from the ball",
      "Direct: can score straight from the kick",
      "Indirect: must be touched by a second player before it counts if it goes in",
    ],
    camRelevance:
      "Set pieces from 18-25 yards out are a classic number 10 responsibility — this is where your shooting and shot power training pays off.",
  },
  {
    id: "penalties",
    name: "Penalties",
    nameEs: "Penaltis",
    summary:
      "Awarded for a foul inside the penalty area; a single shot from the penalty spot against just the goalkeeper.",
    details: [
      "Taken 12 yards from goal",
      "All other players must stay outside the box and the arc",
      "The goalkeeper must stay on their line until the ball is kicked",
    ],
    camRelevance:
      "Composure and confidence — two of your mental attributes — decide penalties more than raw finishing ability.",
  },
  {
    id: "corners",
    name: "Corners",
    nameEs: "Córners",
    summary:
      "Awarded to the attacking team when the ball goes out over the goal line off a defender.",
    details: [
      "Taken from the corner arc nearest to where the ball went out",
      "Can be played short or delivered directly into the box",
      "A great source of crossing and heading chances",
    ],
    camRelevance:
      "If you're not on delivery duty, this is a moment to find pockets of space at the edge of the box for a second-ball chance.",
  },
];
