import { PrimaryItemsWidget } from "@/widgets/primary-items-widget";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 p-2 md:p-4">
      <div className="flex justify-center p-2 mx-auto max-w-4xl">
        <PrimaryItemsWidget />
      </div>
    </div>
  );
}
