import * as Dialog from "@radix-ui/react-dialog";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { Phone, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { kelaAreas, kelaTel } from "@/config/kela";
import { trackEvent } from "@/lib/analytics";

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
    <KelaCtx.Provider value={{ openKela: (id) => { opener.current = document.activeElement as HTMLElement | null; setArea(id); setOpen(true); trackEvent("open_kela_info", { area: id ?? "all" }); } }}>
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
            className="fixed z-50 flex max-h-[90svh] flex-col overflow-y-auto overscroll-contain border border-white/10 bg-background p-6 shadow-2xl max-md:inset-x-0 max-md:bottom-0 max-md:rounded-t-3xl max-md:pb-8 md:left-1/2 md:top-1/2 md:w-full md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-3xl data-[state=open]:animate-in data-[state=open]:fade-in-0 max-md:data-[state=open]:slide-in-from-bottom"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/15 md:hidden" />
            <div className="sticky -top-6 z-10 -mx-6 -mt-6 flex items-start justify-between gap-4 bg-background px-6 pt-6 pb-2">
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
            <p className="mt-3 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
              {t("kela_toive_title")}
            </p>

            <div className="mt-5 grid gap-3">
              {[...kelaAreas].sort((x, y) => Number(y.id === area) - Number(x.id === area)).map((a) => {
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
                      onClick={() => trackEvent("click_call", { type: "kela", area: a.id })}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-kela px-4 py-3.5 text-base font-bold text-kela-foreground transition-transform hover:scale-[1.02]"
                    >
                      <Phone className="h-5 w-5" /> {t("kela_call")} {a.number}
                    </a>
                    {a.toivetaksit.length > 0 && (
                      <div className="mt-4">
                        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("kela_toive_list")}</div>
                        <ul className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
                          {a.toivetaksit.map((tx) => (
                            <li key={tx.tunnus + tx.nimi} className="flex items-baseline gap-2 rounded-full border border-primary/60 px-3 py-1.5">
                              <span className="font-mono text-base font-bold text-foreground">{tx.tunnus}</span>
                              <span className="truncate text-xs text-muted-foreground">{tx.nimi}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </KelaCtx.Provider>
  );
}
