import FUIHeroWithBorders from "@/components/ui/herowith-logos";

export default function Home() {
  return (
    <main className="min-h-screen">
      <FUIHeroWithBorders />
      {/* Additional sections for Event Management Features could go here */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="p-6 border rounded-xl bg-card hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold mb-2">Smart Organization</h3>
                    <p className="text-muted-foreground">Manage complex schedules and large-scale attendee lists with ease.</p>
                </div>
                <div className="p-6 border rounded-xl bg-card hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
                    <p className="text-muted-foreground">Track ticket sales and attendee engagement in real-time.</p>
                </div>
                <div className="p-6 border rounded-xl bg-card hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold mb-2">Scalable Solutions</h3>
                    <p className="text-muted-foreground">From local meetups to global conventions, we scale with your needs.</p>
                </div>
            </div>
        </div>
      </section>
    </main>
  );
}
