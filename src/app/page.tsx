import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

// หน้าตัวอย่าง design system ชั่วคราว (ขั้น 1.5) — จะถูกแทนที่ด้วยหน้าจริงในขั้น 1.6/1.7
// ข้อความยัง hardcode ไว้เพราะระบบ i18n มาในขั้น 1.7

const swatches = [
  { name: "primary", className: "bg-primary text-primary-foreground" },
  { name: "secondary", className: "bg-secondary text-secondary-foreground" },
  { name: "accent", className: "bg-accent text-accent-foreground" },
  { name: "muted", className: "bg-muted text-muted-foreground" },
  { name: "success", className: "bg-success text-success-foreground" },
  { name: "warning", className: "bg-warning text-warning-foreground" },
  { name: "destructive", className: "bg-destructive text-destructive-foreground" },
] as const;

export default function DesignPreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 p-6">
      <header className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Design system preview</h1>
        <ThemeToggle label="Toggle theme" />
      </header>

      <section className="flex flex-col gap-2 rounded-2xl border bg-card p-5 text-card-foreground">
        <p className="text-3xl font-semibold">สวัสดีครับ Hello!</p>
        <p className="text-muted-foreground">
          ฟอนต์ไทย Noto Sans Thai · English font Inter · ตัวเลข 0123456789
        </p>
        <p className="text-sm">ภาษาไทยมีสระบน ล่าง และวรรณยุกต์: ปู่ ผู้ เก๋ ญี่ปุ่น ฤๅษี</p>
      </section>

      <section className="flex flex-wrap items-center gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map((swatch) => (
          <div key={swatch.name} className={`rounded-xl p-4 text-sm font-medium ${swatch.className}`}>
            {swatch.name}
          </div>
        ))}
      </section>
    </main>
  );
}
