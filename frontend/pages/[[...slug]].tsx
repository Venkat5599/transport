import dynamic from "next/dynamic";

const ClientAppShell = dynamic(() => import("../src/next/AppShell"), {
  ssr: false,
});

export default function CatchAllPage() {
  return <ClientAppShell />;
}
