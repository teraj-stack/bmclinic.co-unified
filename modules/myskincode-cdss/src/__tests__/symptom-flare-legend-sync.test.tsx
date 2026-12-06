// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ---- In-memory backing for the persisted preference ----
const store = { collapsed: false };
const getMock = vi.fn(async () => ({ collapsed: store.collapsed }));
const setMock = vi.fn(async ({ data }: { data: { collapsed: boolean } }) => {
  store.collapsed = data.collapsed;
  return { collapsed: store.collapsed };
});

// Mock server functions module — the component only cares about the call shape.
vi.mock("@/lib/legend-pref.functions", () => ({
  getLegendCollapsed: (...args: unknown[]) => getMock(...(args as [])),
  setLegendCollapsed: (input: { data: { collapsed: boolean } }) => setMock(input),
}));

// `useServerFn` would normally wire RPC plumbing; in tests it just returns the fn.
vi.mock("@tanstack/react-start", () => ({
  useServerFn: <T,>(fn: T) => fn,
}));

import { SymptomFlareCurve } from "@/components/SymptomFlareCurve";

const steps = [
  { label: "Krok 1" },
  { label: "Krok 2" },
  { label: "Krok 3" },
  { label: "Krok 4" },
];

function renderTwoCharts() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <div data-testid="chart-a"><SymptomFlareCurve steps={steps} /></div>
      <div data-testid="chart-b"><SymptomFlareCurve steps={steps} /></div>
    </QueryClientProvider>,
  );
}

describe("SymptomFlareCurve — synchronizacja preferencji zwijania legendy", () => {
  beforeEach(() => {
    store.collapsed = false;
    getMock.mockClear();
    setMock.mockClear();
  });
  afterEach(() => cleanup());

  it("renderuje obie legendy gdy preferencja = rozwinięta", async () => {
    const { findAllByText } = renderTwoCharts();
    const tiles = await findAllByText("Zaostrzenie");
    expect(tiles).toHaveLength(2);
  });

  it("kliknięcie 'Zwiń' w jednym wykresie zwija legendę w obu (wspólny cache)", async () => {
    const { findAllByRole, queryAllByText } = renderTwoCharts();

    // Najpierw obie legendy widoczne.
    await waitFor(() => expect(queryAllByText("Zaostrzenie")).toHaveLength(2));

    const toggles = await findAllByRole("button", { name: /zwiń/i });
    expect(toggles).toHaveLength(2);

    fireEvent.click(toggles[0]);

    // Optimistic update współdzielonego query — obie legendy znikają.
    await waitFor(() => expect(queryAllByText("Zaostrzenie")).toHaveLength(0));

    // Mutacja została wysłana raz, z collapsed=true.
    expect(setMock).toHaveBeenCalledTimes(1);
    expect(setMock).toHaveBeenCalledWith({ data: { collapsed: true } });
    expect(store.collapsed).toBe(true);

    // Oba przyciski przełączyły się na "Rozwiń".
    const expanded = await findAllByRole("button", { name: /rozwiń/i });
    expect(expanded).toHaveLength(2);
  });

  it("kliknięcie 'Rozwiń' w drugim wykresie rozwija oba", async () => {
    store.collapsed = true;
    const { findAllByRole, queryAllByText } = renderTwoCharts();

    await waitFor(() => expect(queryAllByText("Zaostrzenie")).toHaveLength(0));

    const expandButtons = await findAllByRole("button", { name: /rozwiń/i });
    fireEvent.click(expandButtons[1]);

    await waitFor(() => expect(queryAllByText("Zaostrzenie")).toHaveLength(2));
    expect(setMock).toHaveBeenCalledWith({ data: { collapsed: false } });
    expect(store.collapsed).toBe(false);
  });

  it("preferencja jest pobierana raz dla obu wykresów (dedup TanStack Query)", async () => {
    const { findAllByText } = renderTwoCharts();
    await findAllByText("Zaostrzenie");
    // ten sam queryKey w obu instancjach → jedno wywołanie fetchera.
    expect(getMock).toHaveBeenCalledTimes(1);
  });
});
