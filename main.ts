import { writeFileSync } from "node:fs";

const EARTH_V2_PATCH_NOTE =
  "v2.0 — Fixed a bug where 'once-in-a-century' floods were respawning every spring.";

writeFileSync("/output/entry.txt", EARTH_V2_PATCH_NOTE, "utf8");
