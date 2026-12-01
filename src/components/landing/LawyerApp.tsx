import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  EyeOff,
  Fingerprint,
  Newspaper,
  Search,
  ShieldCheck,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LawyerAppMock } from "@/components/landing/LawyerAppMock";
import { redirectToTrial } from "@/lib/utils";
import {
  APP_ADVOGADO_CHIPS,
  APP_ADVOGADO_COPY,
  APP_ADVOGADO_FEATURES,
  type AppAdvogadoChipId,
  type AppAdvogadoFeatureId,
} from "@/config/app-advogado.content";

const featureIcons: Record<AppAdvogadoFeatureId, LucideIcon> = {
  prazos: CalendarClock,
  publicacoes: Newspaper,
  busca: Search,
  horas: Timer,
};

const chipIcons: Record<AppAdvogadoChipId, LucideIcon> = {
  bloqueio: Fingerprint,
  avisos: EyeOff,
  aparelho: ShieldCheck,
};

export function LawyerApp() {
  return (
    <section
      id="app-advogado"
      className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 overflow-hidden"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Conteúdo */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <span className="text-primary font-semibold">
                {APP_ADVOGADO_COPY.eyebrow}
              </span>
              {/* texto escuro: o branco de `accent-foreground` sobre o âmbar não tem contraste */}
              <span className="px-3 py-0.5 rounded-full bg-accent text-foreground text-xs font-bold uppercase tracking-wide">
                {APP_ADVOGADO_COPY.status}
              </span>
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6"
            >
              {APP_ADVOGADO_COPY.title}{" "}
              <span className="text-gradient">
                {APP_ADVOGADO_COPY.titleHighlight}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-8"
            >
              {APP_ADVOGADO_COPY.description}
            </motion.p>

            <div className="space-y-6 mb-8">
              {APP_ADVOGADO_FEATURES.map((feature, index) => {
                const Icon = featureIcons[feature.id];
                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {APP_ADVOGADO_CHIPS.map((chip) => {
                const Icon = chipIcons[chip.id];
                return (
                  <li
                    key={chip.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-sm text-muted-foreground"
                  >
                    <Icon className="w-4 h-4 text-primary shrink-0" />
                    {chip.label}
                  </li>
                );
              })}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="w-full sm:w-auto gradient-cta text-primary-foreground font-semibold px-8 shadow-elevated hover:opacity-90 transition-all"
                onClick={redirectToTrial}
              >
                {APP_ADVOGADO_COPY.cta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <p className="mt-3 text-sm text-muted-foreground">
                {APP_ADVOGADO_COPY.availability}
              </p>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative w-full max-w-[330px] mx-auto"
          >
            <p
              aria-hidden="true"
              className="mb-3 text-xs text-muted-foreground text-center"
            >
              {APP_ADVOGADO_COPY.mockCaption}
            </p>
            <LawyerAppMock />
            <div className="absolute -top-4 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-4 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
