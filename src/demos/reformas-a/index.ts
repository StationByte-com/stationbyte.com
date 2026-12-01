import type { DemoModule } from "../types";
import { business } from "./business";
import { copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "reformas-a", trade: "reformas", design: "Precio Cerrado" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
