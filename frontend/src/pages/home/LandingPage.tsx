import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BadgeCheck,
  BusFront,
  Clock3,
  LocateFixed,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react";

import { SearchForm } from "@/components/forms/SearchForm";

const quickFacts = [
  { value: "SRM", label: "Student commute network" },
  { value: "Live", label: "Bus tracking" },
  { value: "Routes", label: "Campus & city stops" },
  { value: "Safe", label: "Verified trips" },
];

const studentHighlights = [
  { icon: Ticket, title: "Book in seconds", text: "Find your route, compare buses, and book without extra steps." },
  { icon: LocateFixed, title: "Track live", text: "See where your bus is and when it will reach your stop." },
  { icon: Clock3, title: "Plan better", text: "Use timings that fit SRM class hours, labs, and exams." },
  { icon: ShieldCheck, title: "Student-first", text: "Built for SRM students, with clean access and fewer distractions." },
];

export function LandingPage() {
  const navigate = useNavigate();

  const handleSearch = (from: string, to: string) => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    navigate(`/student/search?${params.toString()}`);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/40 px-4 backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm">
              <BusFront className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-lg font-bold leading-none">SRM Drives</div>
              <div className="text-[11px] uppercase tracking-[0.24em] text-white/60">For SRM students</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link className="text-sm font-medium text-white/60 transition-colors hover:text-white" to="/student/search">
              Search buses
            </Link>
            <Link className="text-sm font-medium text-white/60 transition-colors hover:text-white" to="/about">
              Routes
            </Link>
            <Link className="text-sm font-medium text-white/60 transition-colors hover:text-white" to="/contact">
              Help
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/login?role=driver")}>
              Driver
            </Button>
            <Button variant="outline" onClick={() => navigate("/login?role=student")}>
              Student Login
            </Button>
            <Button onClick={() => navigate("/student/search")}>
              Book Now
            </Button>
          </div>
        </div>
      </header>

      <main className="pb-24 pt-16">
        <section className="relative overflow-hidden bg-black/60 backdrop-blur-sm px-4 py-10 md:py-14 border-b border-white/10">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="relative z-10 mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center"
          >
            <div className="space-y-6 text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase">
                <Sparkles className="h-4 w-4" /> SRM student commute portal
              </span>

              <h1 className="max-w-xl font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
                Book your SRM bus the easy way.
              </h1>

              <p className="max-w-xl text-base leading-7 text-white/85 md:text-lg">
                Search routes, compare options, and track your college bus in one clean student-first experience.
                Built for SRM students who need speed, clarity, and live updates.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {quickFacts.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/20 bg-white/5 p-4 backdrop-blur-sm">
                    <div className="font-display text-2xl font-bold">{item.value}</div>
                    <div className="mt-1 text-sm text-white/80">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button className="h-12 px-6 font-semibold" onClick={() => navigate("/student/search")}>
                  Search buses
                </Button>
                <Button
                  variant="outline"
                  className="h-12 px-6 font-semibold"
                  onClick={() => navigate("/login?role=student")}
                >
                  Student login
                </Button>
                <Button
                  variant="outline"
                  className="h-12 px-6 font-semibold"
                  onClick={() => navigate("/login?role=driver")}
                >
                  Driver login
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl p-4 shadow-2xl md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Search buses</div>
                  <h2 className="mt-1 text-2xl font-bold">Find your ride</h2>
                </div>
                <div className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold">
                  SRM only
                </div>
              </div>

              <SearchForm onSearch={handleSearch} />

              <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                  <BadgeCheck className="mx-auto mb-2 h-4 w-4" />
                  Verified routes
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                  <BusFront className="mx-auto mb-2 h-4 w-4" />
                  Live tracking
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                  <Users className="mx-auto mb-2 h-4 w-4" />
                  Student travel
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {studentHighlights.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="rounded-3xl border border-white/20 bg-white/5 backdrop-blur-sm p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="grid gap-4 rounded-[28px] border border-white/20 bg-white/5 backdrop-blur-sm p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Most used by SRM students</div>
              <h2 className="mt-2 text-3xl font-bold">Everything you need for campus travel.</h2>
              <p className="mt-3 max-w-2xl text-white/70">
                Search buses from hostels, academic blocks, and nearby stops. Keep it simple, fast, and useful for daily SRM commutes.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Main Gate",
                  "Academic Block",
                  "Hostel",
                  "Library",
                  "Kattankulathur",
                ].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-5">
              <div className="text-sm font-semibold">Popular route actions</div>
              <div className="mt-4 space-y-3">
                <Button className="w-full justify-between" onClick={() => navigate("/student/search?from=Main%20Gate&to=Hostel") }>
                  Main Gate to Hostel
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="w-full justify-between" onClick={() => navigate("/student/search?from=Academic%20Block&to=Library") }>
                  Academic Block to Library
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="w-full justify-between" onClick={() => navigate("/student/search?from=Potheri&to=SRM%20University") }>
                  Potheri to SRM University
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 z-50 flex h-18 w-full items-center justify-around border-t border-white/10 bg-black/40 px-4 backdrop-blur-xl md:hidden">
        <Link className="flex flex-col items-center rounded-xl px-4 py-2" to="/student/search">
          <LocateFixed className="h-5 w-5" />
          <span className="mt-1 text-[10px] font-semibold tracking-[0.1em] uppercase">Search</span>
        </Link>
        <Link className="flex flex-col items-center px-4 py-2 text-white/60 transition-colors hover:text-white" to="/login?role=student">
          <Users className="h-5 w-5" />
          <span className="mt-1 text-[10px] font-semibold tracking-[0.1em] uppercase">Student</span>
        </Link>
        <Link className="flex flex-col items-center px-4 py-2 text-white/60 transition-colors hover:text-white" to="/login?role=driver">
          <BusFront className="h-5 w-5" />
          <span className="mt-1 text-[10px] font-semibold tracking-[0.1em] uppercase">Driver</span>
        </Link>
      </nav>

      <footer className="border-t border-white/10 bg-black/40 backdrop-blur-xl px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-sm font-semibold">SRM Drives</div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
            <Link className="hover:text-white" to="/about">Routes</Link>
            <Link className="hover:text-white" to="/contact">Help</Link>
            <span className="text-white/20">|</span>
            <Link className="hover:text-white" to="/login?role=student">Student</Link>
            <Link className="hover:text-white" to="/login?role=driver">Driver</Link>
          </div>
          <div className="text-xs text-white/40">Built for SRM student travel</div>
        </div>
      </footer>
    </div>
  );
}