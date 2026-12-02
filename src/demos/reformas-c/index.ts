import type { DemoModule } from "../types";
import { business } from "./business";
import { copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "reformas-c", trade: "reformas", design: "Tu Jefe de Obra" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
