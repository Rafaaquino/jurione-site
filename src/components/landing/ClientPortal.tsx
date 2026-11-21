import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CalendarClock,
  Check,
  Clock,
  Eye,
  EyeOff,
  FileDown,
  Share2,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { redirectToTrial } from "@/lib/utils";
import {
  PORTAL_CLIENTE_CHIPS,
  PORTAL_CLIENTE_COPY,
  PORTAL_CLIENTE_FEATURES,
  PORTAL_CLIENTE_MOCK,
  type PortalChipId,
  type PortalFeatureId,
} from "@/config/portal-cliente.content";

const featureIcons: Record<PortalFeatureId, LucideIcon> = {
  compartilhar: Share2,
  acompanhamento: Clock,
  agenda: CalendarClock,
  documentos: FileDown,
};

const chipIcons: Record<PortalChipId, LucideIcon> = {
  leitura: Eye,
  acesso: ShieldCheck,
  celular: Smartphone,
};

/** Janela do portal como o cliente vê. Decorativa: os dados são fictícios. */
function PortalMock() {
  const m = PORTAL_CLIENTE_MOCK;

  return (
    <div
      aria-hidden="true"
      className="relative bg-card rounded-2xl border border-border shadow-elevated overflow-hidden"
    >
      {/* Barra do portal */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-secondary/30">
        <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
          <span className="text-primary-foreground font-display font-bold">
            {m.escritorioInicial}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm truncate">{m.escritorio}</p>
          <p className="text-xs text-muted-foreground">{m.subtitulo}</p>
        </div>
        <div className="relative shrink-0">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
            {m.avisosNaoLidos}
          </span>
        </div>
      </div>

      <div className="p-5 lg:pb-10 space-y-5">
        {/* Processo */}
        <div>
          <p className="text-sm text-muted-foreground">{m.saudacao}</p>
          <p className="font-display font-bold text-base sm:text-lg break-all">
            {m.processo.numero}
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              {m.processo.area}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-600 text-xs font-semibold">
              {m.processo.situacao}
            </span>
          </div>
        </div>

        {/* Fases percorridas */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-3">
            {m.fasesTitulo}
          </p>
          <ol className="flex items-start">
            {m.fases.map((fase, i) => (
              <li
                key={fase.label}
                className="flex-1 flex flex-col items-center relative"
              >
                {i > 0 && (
                  <span
                    className={`absolute top-3 right-1/2 w-full h-0.5 ${
                      fase.estado === "futura" ? "bg-border" : "bg-primary"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    fase.estado === "feita"
                      ? "gradient-primary text-primary-foreground"
                      : fase.estado === "atual"
                        ? "bg-card border-2 border-primary text-primary"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {fase.estado === "feita" ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    i + 1
                  )}
                </span>
                <span
                  className={`mt-1.5 text-[11px] text-center leading-tight ${
                    fase.estado === "atual"
                      ? "font-semibold text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {fase.label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Próxima data */}
        <div className="flex items-center gap-3 rounded-xl bg-accent/10 border border-accent/30 px-4 py-3">
          <CalendarClock className="w-5 h-5 text-accent shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">
              {m.proximaData.rotulo}
            </p>
            <p className="text-sm font-semibold">
              {m.proximaData.titulo}{" "}
              <span className="text-muted-foreground font-normal">
                · {m.proximaData.quando}
              </span>
            </p>
          </div>
        </div>

        {/* Andamentos */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-2">
            {m.andamentosTitulo}
          </p>
          <ul className="space-y-2">
            {m.andamentos.map((a) => (
              <li key={a.data + a.titulo} className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-sm flex-1">{a.titulo}</span>
                <span className="text-xs text-muted-foreground shrink-0">
                  {a.data}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Painel do escritório: o que fica visível ao cliente. A partir de `lg` encosta na borda inferior do mock, sem cobrir conteúdo. */
function PortalControlCard() {
  const m = PORTAL_CLIENTE_MOCK;

  return (
    <div
      aria-hidden="true"
      className="relative z-10 mt-4 lg:-mt-8 lg:ml-auto lg:mr-6 lg:w-72 bg-card rounded-xl border border-border shadow-elevated p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Share2 className="w-3.5 h-3.5 text-primary" />
        </div>
        <p className="text-sm font-semibold leading-tight">{m.controleTitulo}</p>
      </div>
      <ul className="space-y-1.5">
        {m.liberacoes.map((item) => (
          <li
            key={item.rotulo}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className={item.ativo ? "" : "text-muted-foreground"}>
              {item.rotulo}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                item.ativo
                  ? "bg-green-500/10 text-green-600"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {item.ativo ? (
                <Eye className="w-3 h-3" />
              ) : (
                <EyeOff className="w-3 h-3" />
              )}
              {item.ativo ? m.liberadoLabel : m.ocultoLabel}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClientPortal() {
  return (
    <section
      id="portal-cliente"
      className="py-20 md:py-32 bg-secondary/30 overflow-hidden"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative lg:order-first order-last"
          >
            <p
              aria-hidden="true"
              className="mb-3 text-xs text-muted-foreground"
            >
              {PORTAL_CLIENTE_COPY.mockCaption}
            </p>
            <PortalMock />
            <PortalControlCard />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
          </motion.div>

          {/* Conteúdo */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-primary font-semibold mb-4"
            >
              {PORTAL_CLIENTE_COPY.eyebrow}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6"
            >
              {PORTAL_CLIENTE_COPY.title}{" "}
              <span className="text-gradient">
                {PORTAL_CLIENTE_COPY.titleHighlight}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-8"
            >
              {PORTAL_CLIENTE_COPY.description}
            </motion.p>

            <div className="space-y-6 mb-8">
              {PORTAL_CLIENTE_FEATURES.map((feature, index) => {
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
              {PORTAL_CLIENTE_CHIPS.map((chip) => {
                const Icon = chipIcons[chip.id];
                return (
                  <li
                    key={chip.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-sm text-muted-foreground"
                  >
                    <Icon className="w-4 h-4 text-primary" />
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
                {PORTAL_CLIENTE_COPY.cta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
