import { motion } from "framer-motion";
import { Bus, Users, Cpu } from "lucide-react";

export function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
        <div className="space-y-4 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">About SRM Drives</h1>
          <p className="mx-auto max-w-3xl text-lg text-white/60">
          A smart transport management system built for SRM University by the TSRCT team.
          </p>
        </div>

        <div className="space-y-8">
          <section className="glass-panel rounded-xl p-7 md:p-8">
            <h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-semibold text-white">
              <Bus className="h-6 w-6 text-white" /> Our Mission
            </h2>
            <p className="text-white/65">
              SRM Drives aims to revolutionize campus commuting by providing real-time bus tracking,
              intelligent route planning, and seamless ride booking for over 40,000 students and staff
              at SRM University, Kattankulathur.
            </p>
          </section>

          <section className="glass-panel rounded-xl p-7 md:p-8">
            <h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-semibold text-white">
              <Cpu className="h-6 w-6 text-white" /> Technology
            </h2>
            <p className="mb-4 text-white/65">
              Built with modern web technologies for performance, scalability, and reliability:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {["React.js", "TypeScript", "Tailwind CSS", "Bun.js", "Hono", "MySQL", "Leaflet Maps", "Framer Motion", "Zustand"].map(
                (tech) => (
                  <div
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.02] p-3 text-center text-sm font-medium text-white/85"
                  >
                    {tech}
                  </div>
                )
              )}
            </div>
          </section>

          <section className="glass-panel rounded-xl p-7 md:p-8">
            <h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-semibold text-white">
              <Users className="h-6 w-6 text-white" /> Three User Roles
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-2 font-semibold text-white">Students</h3>
                <p className="text-sm text-white/65">
                  Search buses, track live, book rides, view routes.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-2 font-semibold text-white">Drivers</h3>
                <p className="text-sm text-white/65">
                  Start trips, update location, mark stops, emergency alerts.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-2 font-semibold text-white">Admins</h3>
                <p className="text-sm text-white/65">
                  Manage buses, routes, drivers, analytics, and reports.
                </p>
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}