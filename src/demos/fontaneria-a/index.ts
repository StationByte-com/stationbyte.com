import type { DemoModule } from "../types";
import { business } from "./business";
import { copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "fontaneria-a", trade: "fontaneria", design: "Urgencia directa" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
