import { createFileRoute } from "@tanstack/react-router";
import { PcaStudyApp } from "@/components/pca/app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <PcaStudyApp />;
}
