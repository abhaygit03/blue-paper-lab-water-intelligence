import { AppShell } from "@/components/AppShell";
import { SampleTable } from "@/components/SampleTable";
import { SectionHeader } from "@/components/SectionHeader";
import { samples } from "@/lib/water";

export default function SampleListPage() {
  return (
    <AppShell>
      <SectionHeader
        eyebrow="Sample registry"
        title="Sample List"
        description="Mock JSON records for collected water samples, including location, source type, BWI score, and risk classification."
      />
      <SampleTable samples={samples} />
    </AppShell>
  );
}
