import { Fraunces } from "next/font/google";

/** Fraunces is used by both the home page and the Ateliê Buganvília logo, so it is loaded once here. */
export const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
