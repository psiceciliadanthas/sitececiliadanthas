import type { ScreenKind } from "@/data/pratika";

// Ilustrações decorativas do conceito da plataforma. Não são capturas de tela
// reais e não contêm textos de atividades: apenas formas, para dar uma ideia
// da organização. Ficam ocultas para leitores de tela.

const bar = "rounded-full bg-sand-deep";

// Visão geral: busca, categorias e blocos de atividades (usada no topo da página).
export function PlatformMock({ chips }: { chips: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-card bg-ivory p-4 text-forest shadow-lift sm:p-5"
    >
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
        <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
        <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
      </div>

      <div className="mt-4 flex h-9 items-center rounded-full bg-sand px-4">
        <span className={`h-2 w-1/3 ${bar}`} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full bg-sage-mist px-3 py-1 text-xs font-medium"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((tile) => (
          <div key={tile} className="rounded-xl bg-sand p-3">
            <div className="h-16 rounded-lg bg-sage-mist" />
            <div className={`mt-3 h-2 w-3/4 ${bar}`} />
            <div className={`mt-2 h-2 w-1/2 ${bar}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Ilustração de uma tela específica, usada enquanto não há captura real.
export function ScreenIllustration({ kind }: { kind: ScreenKind }) {
  return (
    <div
      aria-hidden="true"
      className="aspect-[4/3] rounded-card border border-sand-deep bg-ivory p-4"
    >
      {kind === "biblioteca" ? (
        <div className="flex h-full flex-col gap-3">
          <div className="flex h-7 items-center rounded-full bg-sand px-3">
            <span className={`h-1.5 w-1/3 ${bar}`} />
          </div>
          <div className="flex gap-2">
            {[0, 1, 2].map((chip) => (
              <span key={chip} className="h-5 w-14 rounded-full bg-sage-mist" />
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((tile) => (
              <div key={tile} className="rounded-lg bg-sand" />
            ))}
          </div>
        </div>
      ) : null}

      {kind === "atendimento" ? (
        <div className="flex h-full flex-col gap-3">
          <div className="flex-1 rounded-xl bg-sage-mist" />
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-6 w-6 rounded-full bg-sand-deep" />
            ))}
          </div>
        </div>
      ) : null}

      {kind === "organizador" ? (
        <div className="flex h-full flex-col gap-2.5">
          <div className="flex gap-2">
            {[0, 1, 2].map((tab) => (
              <span key={tab} className="h-5 w-16 rounded-full bg-sage-mist" />
            ))}
          </div>
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex flex-1 items-center gap-3 rounded-lg bg-sand px-3">
              <span className="h-4 w-4 shrink-0 rounded-full bg-sage-mist" />
              <span className={`h-2 flex-1 ${bar}`} />
              <span className="h-4 w-10 shrink-0 rounded-full bg-sage-mist" />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
