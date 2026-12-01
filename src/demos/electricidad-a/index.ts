import type { DemoModule } from "../types";
import { business, copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "electricidad-a", trade: "electricidad", design: "Avería al momento" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
