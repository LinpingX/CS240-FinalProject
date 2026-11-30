import { writeFile, mkdir } from "node:fs/promises";

const letters = "abcdefghijklmnopqrstuvwxyz".split("");
const meals = [];

for (const l of letters) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${l}`);
  const data = await res.json();
  if (data.meals) meals.push(...data.meals);
  if (meals.length >= 40) break;
}

await mkdir("sample-data", { recursive: true });
await writeFile("sample-data/themealdb.json", JSON.stringify({ meals }, null, 2));
console.log(`saved ${meals.length} meals`);