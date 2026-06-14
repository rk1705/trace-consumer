import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Pharmacy } from "./pharmacies";

type FunnelState = {
  pharmacy: Pharmacy | null;
  testKey: string | null;
  slot: string | null;
  setPharmacy: (p: Pharmacy) => void;
  setTestKey: (key: string) => void;
  setSlot: (slot: string | null) => void;
  reset: () => void;
};

// Funnel-Auswahl über die Schritte hinweg, in sessionStorage gehalten
// (übersteht Reload, startet pro Tab/Session neu).
export const useFunnel = create<FunnelState>()(
  persist(
    (set) => ({
      pharmacy: null,
      testKey: null,
      slot: null,
      setPharmacy: (pharmacy) => set({ pharmacy }),
      setTestKey: (testKey) => set({ testKey }),
      setSlot: (slot) => set({ slot }),
      reset: () => set({ pharmacy: null, testKey: null, slot: null }),
    }),
    {
      name: "trace-funnel",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? sessionStorage : (undefined as never),
      ),
    },
  ),
);
