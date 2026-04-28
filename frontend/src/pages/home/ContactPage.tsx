import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ContactPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="mb-4 text-center font-display text-4xl font-bold tracking-tight text-white md:text-5xl">Contact Us</h1>
        <p className="mb-12 text-center text-lg text-white/60">
          Have questions or feedback? Reach out to the SRM Drives team.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="glass-panel border-white/10 bg-white/[0.02]">
            <CardHeader className="text-center">
              <Mail className="mx-auto mb-2 h-8 w-8 text-white" />
              <CardTitle className="text-lg text-white">Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-white/65">
              support@srmdrives.in
            </CardContent>
          </Card>
          <Card className="glass-panel border-white/10 bg-white/[0.02]">
            <CardHeader className="text-center">
              <Phone className="mx-auto mb-2 h-8 w-8 text-white" />
              <CardTitle className="text-lg text-white">Phone</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-white/65">
              +91 44 2745 2270
            </CardContent>
          </Card>
          <Card className="glass-panel border-white/10 bg-white/[0.02]">
            <CardHeader className="text-center">
              <MapPin className="mx-auto mb-2 h-8 w-8 text-white" />
              <CardTitle className="text-lg text-white">Address</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-white/65">
              SRM University, Kattankulathur, Tamil Nadu 603203
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}