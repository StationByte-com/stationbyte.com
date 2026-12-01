import type { DemoModule } from "../types";
import { business } from "./business";
import { copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "fontaneria-b", trade: "fontaneria", design: "Precio a la vista" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
