import type { DemoModule } from "../types";
import { business, copy } from "./content";
import Home from "./Home";
import { logos } from "./logos";

const demo: DemoModule = {
  meta: { slug: "pintura-c", trade: "pintura", design: "Casa protegida" },
  business,
  logos,
  copy,
  Home,
};

export default demo;
