import DemosIndexView, { demoIndexMetadata } from "../../index-view";

export const generateMetadata = () => demoIndexMetadata("pt");

export default function DemosIndexPt() {
  return <DemosIndexView lang="pt" />;
}
