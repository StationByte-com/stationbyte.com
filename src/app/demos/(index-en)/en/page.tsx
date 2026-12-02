import DemosIndexView, { demoIndexMetadata } from "../../index-view";

export const generateMetadata = () => demoIndexMetadata("en");

export default function DemosIndexEn() {
  return <DemosIndexView lang="en" />;
}
