// The Seriously Upgraded Fried Rice Recipe — make.fun entry
// Writes one complete fried rice recipe to /output/entry.txt (1-1000 chars UTF-8).
// Upgrade idea: brown butter + crispy anchovies + salted duck-egg yolk crumble,
// finished with a pressed 60-second char for real wok hei — no plain soy+egg formula.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SALTED-EGG & ANCHOVY FRIED RICE — serves 2, 12 min.
RICE: 2 cups cold day-old jasmine rice, grains apart.
SAUCE: 1 tbsp light soy, 1 tbsp kecap manis, 1 tsp oyster sauce, 1 tsp Shaoxing wine, 1/2 tsp sugar, 1/4 tsp white pepper.
PROTEIN: 30 g dried anchovies; 1 salted duck-egg yolk, mashed; 2 eggs, beaten.
VEG: 3 spring onions, 1/2 cup peas, 1 carrot, 1 cup sprouts.
AROMATICS: 4 garlic cloves, 2 shallots, 1 tsp ginger, 1 red chilli.
1. Wok HIGH, 1 tbsp oil. Fry anchovies 2 min, crisp; set aside.
2. 1 tbsp butter, brown 30 sec till nutty. Aromatics in, 30 sec.
3. Eggs in, scramble 30 sec, push aside.
4. Rice + sauce, toss 2 min on HIGH.
5. Veg, yolk in, toss 1 min. Press flat, char 60 sec, toss. Top anchovies.
VARIATIONS: Prawn: 150 g prawns seared first instead of anchovies. Veggie: 100 g mushrooms + 1 tbsp miso in sauce.
TIPS: Day-old cold rice only — fresh rice steams. Wok screaming hot, never crowd. Sauce round the wok edge, never on rice, so it caramelises, never soaks.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${[...RECIPE].length} chars)`);
