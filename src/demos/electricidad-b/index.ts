import type { DemoModule } from "../types";
import { business, copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "electricidad-b", trade: "electricidad", design: "Ficha técnica" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
