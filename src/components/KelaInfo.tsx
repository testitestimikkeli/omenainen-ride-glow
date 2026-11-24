import * as Dialog from "@radix-ui/react-dialog";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { Phone, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { kelaAreas, toivetaksiTunnukset, kelaTel } from "@/config/kela";

type Ctx = { openKela: (areaId?: string) => void };
const KelaCtx = createContext<Ctx | null>(null);

export function useKelaInfo() {
  const c = useContext(KelaCtx);
  if (!c) throw new Error("useKelaInfo must be used within KelaInfoProvider");
  return c;
}

export function KelaInfoProvider({ children }: { children: ReactNode }) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [area, setArea] = useState<string | undefined>();
  const opener = useRef<HTMLElement | null>(null);

  return (
    <KelaCtx.Provider value={{ openKela: (id) => { opener.current = document.activeElement as HTMLElement | null; setArea(id); setOpen(true); } }}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby="kela-info-intro"
            onCloseAutoFocus={(e) => {
              if (opener.current) {
                e.preventDefault();
                opener.current.focus();
              }
            }}
            className="fixed z-50 flex max-h-[90svh] flex-col overflow-y-auto border border-white/10 bg-background p-6 shadow-2xl max-md:inset-x-0 max-md:bottom-0 max-md:rounded-t-3xl max-md:pb-8 md:left-1/2 md:top-1/2 md:w-full md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-3xl data-[state=open]:animate-in data-[state=open]:fade-in-0 max-md:data-[state=open]:slide-in-from-bottom"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/15 md:hidden" />
            <div className="flex items-start justify-between gap-4">
              <Dialog.Title className="text-2xl font-extrabold tracking-tight">{t("kela_info_title")}</Dialog.Title>
              <Dialog.Close
                aria-label={t("close")}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/5 text-foreground transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>
            </div>
            <Dialog.Description id="kela-info-intro" className="mt-2 text-sm text-muted-foreground">
              {t("kela_info_intro")}
            </Dialog.Description>

            <div className="mt-5 grid gap-3">
              {kelaAreas.map((a) => {
                const hi = a.id === area;
                return (
                  <div
                    key={a.id}
                    className={`rounded-2xl border p-4 transition-colors ${
                      hi ? "border-kela bg-kela/10 glow-kela" : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <div className="text-xs font-semibold uppercase tracking-widest text-kela">{a.name[lang]}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{a.desc[lang]}</p>
                    <a
                      href={kelaTel(a.number)}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-kela px-4 py-3.5 text-base font-bold text-kela-foreground transition-transform hover:scale-[1.02]"
                    >
                      <Phone className="h-5 w-5" /> {t("kela_call")} {a.number}
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-primary/50 bg-primary/5 p-4">
              <div className="text-sm font-bold text-primary">{t("kela_toive_title")}</div>
              {toivetaksiTunnukset.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-5">
                  {toivetaksiTunnukset.map((id) => (
                    <span key={id} className="rounded-full bg-primary/15 px-3 py-1.5 text-center font-mono text-sm font-bold text-primary">
                      {id}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </KelaCtx.Provider>
  );
}
