import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Salted-Egg & Anchovy Fried Rice

For 2: 3 cups cold day-old rice; 2 salted yolks, mashed; 3 tbsp dried anchovies; 2 eggs; 1 carrot, diced, 1/2 cup; 3 spring onions, sliced; 2 garlic cloves, minced; 1 tsp grated ginger; 1 red chilli, deseeded, sliced; sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp fish sauce, 1/2 tsp sugar, 1 tsp sesame oil; 2 tbsp oil.

1. Fry anchovies in 2 tbsp oil on medium-high, 2 min, until crisp; lift out, keep the oil — the flavour base, do not wipe the wok. 2. Fry garlic, ginger, chilli in the same oil 30 sec till fragrant. 3. Push aside, scramble eggs 30 sec; add rice, carrot, sauce; toss on high 2 min. 4. Fold in yolk and half the onions; press flat, leave 60 sec until the edges crisp and smell nutty and smoky, then toss once. 5. Top with anchovies, onions.

Variations: swap anchovies for prawns; swap yolk for parmesan.
Tips: cold dry rice separates: never add water. A screaming-hot wok and still rice make smoke, not steam. Serve at once or it turns soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
