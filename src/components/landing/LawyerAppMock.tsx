import {
  Bell,
  CalendarClock,
  Home,
  MoreHorizontal,
  Newspaper,
  Search,
  Timer,
  type LucideIcon,
} from "lucide-react";
import {
  APP_ADVOGADO_MOCK,
  type AppMockAbaId,
  type AppMockPrazo,
} from "@/config/app-advogado.content";

const tabIcons: Record<AppMockAbaId, LucideIcon> = {
  hoje: Home,
  prazos: CalendarClock,
  publicacoes: Newspaper,
  buscar: Search,
  mais: MoreHorizontal,
};

const toneClasses: Record<AppMockPrazo["tom"], string> = {
  alerta: "bg-red-500/10 text-red-700",
  info: "bg-primary/10 text-blue-700",
};

/** O push como chega ao celular: só o tipo do aviso. */
function PushCard() {
  const { aviso } = APP_ADVOGADO_MOCK;

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-elevated">
      <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
        <Bell className="w-4 h-4 text-primary-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="flex justify-between gap-2 text-[11px] text-muted-foreground">
          <span>{aviso.app}</span>
          <span>{aviso.quando}</span>
        </p>
        <p className="text-sm font-semibold leading-snug">{aviso.titulo}</p>
        <p className="text-xs text-muted-foreground">{aviso.corpo}</p>
      </div>
    </div>
  );
}

/** Tela "Hoje" do aplicativo. */
function PhoneScreen() {
  const m = APP_ADVOGADO_MOCK;

  return (
    <div className="mx-3 mt-3 rounded-[2.25rem] border-[7px] border-foreground bg-background overflow-hidden shadow-elevated">
      <div className="px-4 pt-6 pb-4 space-y-3">
        <div>
          <p className="font-display font-bold text-lg">{m.saudacao}</p>
          <p className="text-xs text-muted-foreground">{m.escritorio}</p>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 px-3 py-2">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Timer className="w-4 h-4 text-primary shrink-0" />
            {m.cronometro.rotulo}
          </p>
          <p className="font-display font-bold tabular-nums">
            {m.cronometro.tempo}
          </p>
        </div>

        <p className="text-xs font-semibold">{m.prazosTitulo}</p>
        <ul className="space-y-2">
          {m.prazos.map((prazo) => (
            <li
              key={prazo.titulo}
              className="rounded-xl border border-border bg-card px-3 py-2"
            >
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${toneClasses[prazo.tom]}`}
              >
                {prazo.vencimento}
              </span>
              <p className="mt-1 text-sm font-semibold leading-snug">
                {prazo.titulo}
              </p>
              <p className="text-xs text-muted-foreground">{prazo.cliente}</p>
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-border bg-card px-3 py-2">
          <p className="text-sm font-semibold">{m.publicacoes.titulo}</p>
          <p className="text-xs text-muted-foreground">
            {m.publicacoes.resumo}
          </p>
        </div>

        <p className="text-xs font-semibold">{m.agenda.titulo}</p>
        <div className="flex gap-3 rounded-xl border border-border bg-card px-3 py-2">
          <p className="text-xs font-semibold text-primary pt-0.5">
            {m.agenda.horario}
          </p>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-snug">
              {m.agenda.evento}
            </p>
            <p className="text-xs text-muted-foreground">{m.agenda.detalhe}</p>
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-5 border-t border-border bg-card py-2">
        {m.abas.map((aba) => {
          const Icon = tabIcons[aba.id];
          const active = aba.id === "hoje";
          return (
            <li
              key={aba.id}
              className={`flex flex-col items-center gap-0.5 text-[8px] tracking-tight min-[360px]:text-[9px] ${
                active ? "text-primary font-semibold" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {aba.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Celular com o aplicativo e um aviso. Decorativo: os dados são fictícios. */
export function LawyerAppMock() {
  return (
    <div aria-hidden="true" className="relative">
      <PushCard />
      <PhoneScreen />
    </div>
  );
}
