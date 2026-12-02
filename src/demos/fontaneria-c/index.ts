import type { DemoModule } from "../types";
import { business } from "./business";
import { copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "fontaneria-c", trade: "fontaneria", design: "Tu fontanero de barrio" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
