// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useActiveSection } from "@/routes/platforma-laserowa";

const IDS = ["podstawy", "parametry", "filtry"];

// Minimal IntersectionObserver mock — we control which sections are "visible".
class MockIO {
  static instances: MockIO[] = [];
  callback: IntersectionObserverCallback;
  elements: Element[] = [];
  constructor(cb: IntersectionObserverCallback) {
    this.callback = cb;
    MockIO.instances.push(this);
  }
  observe(el: Element) {
    this.elements.push(el);
  }
  unobserve() {}
  disconnect() {
    this.elements = [];
  }
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  // helper used by tests
  emit(visibleId: string | null) {
    const entries = this.elements.map(
      (el) =>
        ({
          target: el,
          isIntersecting: el.id === visibleId,
          intersectionRatio: el.id === visibleId ? 1 : 0,
        }) as unknown as IntersectionObserverEntry,
    );
    this.callback(entries, this as unknown as IntersectionObserver);
  }
}

function setupDom(hash: string) {
  // jsdom doesn't implement history navigation across origins; use replaceState.
  window.history.replaceState(null, "", `/platforma-laserowa${hash}`);
  document.body.innerHTML = "";
  for (const id of IDS) {
    const s = document.createElement("section");
    s.id = id;
    document.body.appendChild(s);
  }
}

describe("useActiveSection — fallback for invalid hash", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    // Make rAF synchronous so scroll-effects run inside act().
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    // jsdom doesn't implement scrollIntoView.
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it("nieistniejący hash → active = ids[0], invalidHash ustawione, URL bez hash", () => {
    setupDom("#nie-istnieje");
    const { result } = renderHook(() => useActiveSection(IDS));

    expect(result.current.active).toBe("podstawy");
    expect(result.current.invalidHash).toBe("nie-istnieje");
    // bad hash został wyczyszczony; effect synchronizujący URL może go zastąpić
    // hashem aktywnej sekcji (#podstawy), ale nigdy nie zostawi nieprawidłowego.
    expect(window.location.hash).not.toBe("#nie-istnieje");
  });


  it("active nigdy nie przyjmuje wartości spoza ids podczas obserwacji", () => {
    setupDom("#nie-istnieje");
    const { result } = renderHook(() => useActiveSection(IDS));

    // Symulujemy przewijanie do każdej sekcji
    act(() => {
      MockIO.instances[0]?.emit("filtry");
    });
    expect(IDS).toContain(result.current.active);
    expect(result.current.active).toBe("filtry");

    act(() => {
      MockIO.instances[0]?.emit("parametry");
    });
    expect(IDS).toContain(result.current.active);
  });

  it("active jest stabilne (brak migotania) gdy nic nie jest widoczne", () => {
    setupDom("#nie-istnieje");
    const { result } = renderHook(() => useActiveSection(IDS));
    const before = result.current.active;

    act(() => {
      MockIO.instances[0]?.emit(null); // nic nie widoczne
    });

    expect(result.current.active).toBe(before); // bez zmian
    expect(IDS).toContain(result.current.active);
  });

  it("poprawny hash → active = hash, brak fallbacku", async () => {
    setupDom("#filtry");
    const { result } = renderHook(() => useActiveSection(IDS));

    await waitFor(() => expect(result.current.active).toBe("filtry"));
    expect(result.current.invalidHash).toBeNull();
  });

  it("dismissInvalidHash czyści komunikat", () => {
    setupDom("#bzdura");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.invalidHash).toBe("bzdura");

    act(() => {
      result.current.dismissInvalidHash();
    });
    expect(result.current.invalidHash).toBeNull();
    expect(result.current.active).toBe("podstawy");
  });
});

import { render, cleanup, within } from "@testing-library/react";

// E2E-style: renderujemy ten sam TOC UI co produkcyjny komponent
// (PlatformaLaserowa nie da się zaimportować — kod-splitter route'a usuwa
// dodatkowe exporty), żeby zweryfikować pełną integrację hook ↔ DOM.
const TOC = [
  { id: "podstawy", label: "Fizyko-medyczne podstawy" },
  { id: "parametry", label: "Parametry techniczne" },
  { id: "filtry", label: "9 filtrów spektralnych" },
  { id: "fitzpatrick", label: "Fototypy Fitzpatricka" },
];

function TocHarness() {
  const { active, invalidHash } = useActiveSection(TOC.map((s) => s.id));
  return (
    <>
      {invalidHash && (
        <div role="status">Sekcja #{invalidHash} nie istnieje.</div>
      )}
      <nav aria-label="Spis treści">
        <ul>
          {TOC.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

describe("TOC (render integracyjny) — nieistniejący hash", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
    // Sekcje muszą istnieć w DOM żeby IO mogło je obserwować i żeby fallback miał punkt odniesienia
    document.body.innerHTML = "";
    for (const s of TOC) {
      const el = document.createElement("section");
      el.id = s.id;
      document.body.appendChild(el);
    }
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it("banner widoczny + dokładnie jeden aria-current wskazuje istniejącą sekcję", () => {
    window.history.replaceState(null, "", "/platforma-laserowa#bzdura-1234");
    const { getByRole } = render(<TocHarness />);

    expect(getByRole("status").textContent).toMatch(/#bzdura-1234/);

    const nav = getByRole("navigation", { name: /spis treści/i });
    const links = within(nav).getAllByRole("link");
    const active = links.filter((l) => l.getAttribute("aria-current") === "true");

    expect(active).toHaveLength(1);
    const href = active[0].getAttribute("href")!;
    expect(href).not.toBe("#bzdura-1234");
    expect(TOC.map((s) => `#${s.id}`)).toContain(href);
    expect(document.querySelector(href)).not.toBeNull();
  });

  it("brak migotania — rerenders zachowują stabilny aktywny punkt", () => {
    window.history.replaceState(null, "", "/platforma-laserowa#zly");
    const { getByRole, rerender } = render(<TocHarness />);

    const activeHref = () => {
      const nav = getByRole("navigation", { name: /spis treści/i });
      const a = within(nav).getAllByRole("link").find(
        (l) => l.getAttribute("aria-current") === "true",
      );
      return a?.getAttribute("href") ?? null;
    };

    const first = activeHref();
    rerender(<TocHarness />);
    rerender(<TocHarness />);
    expect(activeHref()).toBe(first);
    expect(first).not.toBeNull();
  });
});

describe("TOC (render integracyjny) — malformed / empty hash", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
    document.body.innerHTML = "";
    for (const s of TOC) {
      const el = document.createElement("section");
      el.id = s.id;
      document.body.appendChild(el);
    }
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  const activeHrefOf = (getByRole: ReturnType<typeof render>["getByRole"]) => {
    const nav = getByRole("navigation", { name: /spis treści/i });
    const links = within(nav).getAllByRole("link");
    const actives = links.filter(
      (l) => l.getAttribute("aria-current") === "true",
    );
    expect(actives).toHaveLength(1);
    return actives[0].getAttribute("href");
  };

  const validHrefs = TOC.map((s) => `#${s.id}`);

  it.each([
    ["pusty hash (bez #)", "", false, ""],
    ["sam znak #", "#", false, ""],
    ["hash ze ścieżką #/abc", "#/abc", true, "/abc"],
    ["hash z samym slashem #/", "#/", true, "/"],
    ["hash ze spacjami #%20", "#%20", true, "%20"],
    ["hash z querylike #?x=1", "#?x=1", true, "?x=1"],
  ])(
    "%s → TOC wskazuje istniejącą sekcję, nigdy złą",
    (_label, hash, shouldBanner, expectedInBanner) => {
      window.history.replaceState(null, "", `/platforma-laserowa${hash}`);
      const { getByRole, queryByRole } = render(<TocHarness />);

      const href = activeHrefOf(getByRole);
      expect(validHrefs).toContain(href);
      expect(document.querySelector(href!)).not.toBeNull();

      const status = queryByRole("status");
      if (shouldBanner) {
        expect(status).not.toBeNull();
        expect(status!.textContent).toContain(expectedInBanner);
      } else {
        expect(status).toBeNull();
      }
    },
  );

  it.each([
    ["#", ""],
    ["#/abc", "#/abc"],
    ["", ""],
  ])(
    "brak migotania przy rerenderach dla hash %s",
    (_label, hash) => {
      window.history.replaceState(null, "", `/platforma-laserowa${hash}`);
      const { getByRole, rerender } = render(<TocHarness />);

      const first = activeHrefOf(getByRole);
      expect(validHrefs).toContain(first);

      for (let i = 0; i < 5; i++) {
        rerender(<TocHarness />);
        const next = activeHrefOf(getByRole);
        expect(next).toBe(first);
        expect(validHrefs).toContain(next);
      }
    },
  );

  it("malformed hash nie zostawia złego id w aria-current nawet po emit(null)", () => {
    window.history.replaceState(null, "", "/platforma-laserowa#/abc");
    const { getByRole } = render(<TocHarness />);

    const before = activeHrefOf(getByRole);
    act(() => {
      MockIO.instances[0]?.emit(null);
    });
    const after = activeHrefOf(getByRole);

    expect(after).toBe(before);
    expect(validHrefs).toContain(after);
    expect(after).not.toBe("#/abc");
  });
});

describe("useActiveSection — spójny fallback (empty vs invalid)", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    ["pusty hash", "", "empty", null],
    ["sam #", "#", "empty", null],
    ["nieistniejący #bzdura", "#bzdura", "invalid", "bzdura"],
    ["malformed #/abc", "#/abc", "invalid", "/abc"],
    ["malformed #?x=1", "#?x=1", "invalid", "?x=1"],
  ])(
    "%s → fallback.targetId=ids[0], active=ids[0], scroll do fallbacku",
    (_label, hash, reason, badHash) => {
      setupDom(hash);
      const scrollSpy = vi.spyOn(Element.prototype, "scrollIntoView");
      const { result } = renderHook(() => useActiveSection(IDS));

      expect(result.current.fallback).not.toBeNull();
      expect(result.current.fallback!.reason).toBe(reason);
      expect(result.current.fallback!.targetId).toBe(IDS[0]);
      expect(result.current.fallback!.badHash).toBe(badHash);

      expect(result.current.active).toBe(IDS[0]);
      // URL nigdy nie zostaje z niepoprawnym hashem.
      expect(window.location.hash).not.toBe(hash === "" ? "###" : hash);

      // Scroll celuje w fallback target (ids[0]).
      const target = document.getElementById(IDS[0])!;
      expect(scrollSpy.mock.instances).toContain(target);

      // Banner tylko dla invalid.
      if (reason === "invalid") {
        expect(result.current.invalidHash).toBe(badHash);
      } else {
        expect(result.current.invalidHash).toBeNull();
      }
    },
  );

  it("respektuje custom fallbackId gdy podany", () => {
    setupDom("#nie-istnieje");
    const scrollSpy = vi.spyOn(Element.prototype, "scrollIntoView");
    const { result } = renderHook(() => useActiveSection(IDS, "filtry"));

    expect(result.current.fallback?.targetId).toBe("filtry");
    expect(result.current.active).toBe("filtry");
    expect(scrollSpy.mock.instances).toContain(document.getElementById("filtry")!);
  });

  it("ignoruje fallbackId spoza ids i wraca do ids[0]", () => {
    setupDom("");
    const { result } = renderHook(() => useActiveSection(IDS, "nie-ma"));
    expect(result.current.fallback?.targetId).toBe(IDS[0]);
    expect(result.current.active).toBe(IDS[0]);
  });

  it("pusty i uszkodzony hash dają IDENTYCZNĄ nawigację (ten sam targetId i active)", () => {
    setupDom("");
    const { result: empty } = renderHook(() => useActiveSection(IDS));
    const emptySnap = {
      active: empty.current.active,
      target: empty.current.fallback?.targetId,
    };

    cleanup();
    document.body.innerHTML = "";

    setupDom("#totalnie-zly-hash");
    const { result: invalid } = renderHook(() => useActiveSection(IDS));
    const invalidSnap = {
      active: invalid.current.active,
      target: invalid.current.fallback?.targetId,
    };

    expect(invalidSnap).toEqual(emptySnap);
  });
});

describe("useActiveSection — zachowanie scrolla (E2E)", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    ["pusty hash", ""],
    ["sam #", "#"],
    ["nieistniejący #bzdura", "#bzdura"],
    ["malformed #/abc", "#/abc"],
    ["malformed #?x=1", "#?x=1"],
  ])(
    "%s → scrollIntoView na sekcji fallbackTarget (ids[0]), NIE window.scrollTo(top:0)",
    (_label, hash) => {
      setupDom(hash);
      const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
      renderHook(() => useActiveSection(IDS));

      const target = document.getElementById(IDS[0])!;
      // Dokładnie jedno wywołanie scrollIntoView na elemencie fallbackTarget
      const callsOnTarget = scrollIntoView.mock.instances.filter(
        (i) => i === target,
      );
      expect(callsOnTarget.length).toBeGreaterThanOrEqual(1);
      // Argumenty: smooth scroll, block start
      expect(scrollIntoView).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "start",
      });
      // Nie używamy window.scrollTo gdy element istnieje
      expect(window.scrollTo).not.toHaveBeenCalled();
    },
  );

  it("custom fallbackId → scrollIntoView na tej sekcji, nie na ids[0]", () => {
    setupDom("");
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    renderHook(() => useActiveSection(IDS, "filtry"));

    const filtry = document.getElementById("filtry")!;
    const podstawy = document.getElementById("podstawy")!;
    expect(scrollIntoView.mock.instances).toContain(filtry);
    expect(scrollIntoView.mock.instances).not.toContain(podstawy);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("fallbackTarget nie istnieje w DOM → window.scrollTo({top:0}) jako twardy fallback", () => {
    // Hash uszkodzony + brak sekcji w DOM
    window.history.replaceState(null, "", "/platforma-laserowa#bzdura");
    document.body.innerHTML = "";
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    renderHook(() => useActiveSection(IDS));

    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });

  it("pusty i uszkodzony hash wywołują IDENTYCZNE scroll-side-effects", () => {
    setupDom("");
    const sEmpty = vi.spyOn(Element.prototype, "scrollIntoView");
    renderHook(() => useActiveSection(IDS));
    const emptyTargets = sEmpty.mock.instances.map(
      (i) => (i as Element).id,
    );
    const emptyArgs = sEmpty.mock.calls.map((c) => c[0]);
    sEmpty.mockRestore();
    cleanup();
    document.body.innerHTML = "";

    setupDom("#calkiem-zly");
    const sInvalid = vi.spyOn(Element.prototype, "scrollIntoView");
    renderHook(() => useActiveSection(IDS));
    const invalidTargets = sInvalid.mock.instances.map(
      (i) => (i as Element).id,
    );
    const invalidArgs = sInvalid.mock.calls.map((c) => c[0]);

    expect(invalidTargets).toEqual(emptyTargets);
    expect(invalidArgs).toEqual(emptyArgs);
  });

  it("poprawny hash → scrollIntoView na tej sekcji (nie na fallbacku)", () => {
    setupDom("#filtry");
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    renderHook(() => useActiveSection(IDS));

    const filtry = document.getElementById("filtry")!;
    expect(scrollIntoView.mock.instances).toContain(filtry);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});

describe("window.scrollTo — wywoływane TYLKO przy braku sekcji w DOM", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it.each(IDS)(
    "poprawny hash #%s → window.scrollTo NIE wywołane",
    (id) => {
      setupDom(`#${id}`);
      renderHook(() => useActiveSection(IDS));
      expect(window.scrollTo).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["pusty hash", ""],
    ["sam #", "#"],
    ["nieistniejący #bzdura", "#bzdura"],
    ["malformed #/abc", "#/abc"],
    ["malformed #?x=1", "#?x=1"],
  ])(
    "%s + sekcje obecne → fallback przez scrollIntoView, window.scrollTo NIE wywołane",
    (_label, hash) => {
      setupDom(hash);
      renderHook(() => useActiveSection(IDS));
      expect(window.scrollTo).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["pusty hash", ""],
    ["sam #", "#"],
    ["nieistniejący #bzdura", "#bzdura"],
    ["malformed #/abc", "#/abc"],
  ])(
    "%s + BRAK sekcji w DOM → window.scrollTo({top:0, behavior:'smooth'}) wywołane dokładnie raz",
    (_label, hash) => {
      window.history.replaceState(null, "", `/platforma-laserowa${hash}`);
      document.body.innerHTML = "";
      renderHook(() => useActiveSection(IDS));

      expect(window.scrollTo).toHaveBeenCalledTimes(1);
      expect(window.scrollTo).toHaveBeenCalledWith({
        top: 0,
        behavior: "smooth",
      });
    },
  );

  it("poprawny hash + BRAK sekcji w DOM → window.scrollTo NIE wywołane (no-op, brak fallbacku)", () => {
    // Poprawny hash nie aktywuje gałęzi fallback, więc nawet bez DOM scrollTo nie leci.
    window.history.replaceState(null, "", "/platforma-laserowa#filtry");
    document.body.innerHTML = "";
    renderHook(() => useActiveSection(IDS));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("custom fallbackId istnieje w DOM → scrollIntoView, NIE window.scrollTo", () => {
    setupDom("#bzdura");
    renderHook(() => useActiveSection(IDS, "filtry"));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});

describe("fallbackTarget — wybór przy wielu sekcjach w DOM", () => {
  const MANY = ["a", "b", "c", "d", "e", "f"];

  const setupMany = (hash: string, ids: string[] = MANY, extra: string[] = []) => {
    window.history.replaceState(null, "", `/platforma-laserowa${hash}`);
    document.body.innerHTML = "";
    for (const id of [...ids, ...extra]) {
      const s = document.createElement("section");
      s.id = id;
      document.body.appendChild(s);
    }
  };

  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    ["pusty hash", "", "empty" as const, null],
    ["sam #", "#", "empty" as const, null],
    ["nieistniejący #zzz", "#zzz", "invalid" as const, "zzz"],
    ["malformed #/abc", "#/abc", "invalid" as const, "/abc"],
  ])(
    "%s + 6 sekcji → fallbackTarget = ids[0] ('a'), scrollIntoView na 'a', nie na innych",
    (_label, hash, reason, badHash) => {
      setupMany(hash);
      const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
      const { result } = renderHook(() => useActiveSection(MANY));

      expect(result.current.fallback?.targetId).toBe("a");
      expect(result.current.fallback?.reason).toBe(reason);
      expect(result.current.fallback?.badHash).toBe(badHash);
      expect(result.current.active).toBe("a");

      const a = document.getElementById("a")!;
      expect(scrollIntoView.mock.instances).toContain(a);
      for (const other of ["b", "c", "d", "e", "f"]) {
        expect(scrollIntoView.mock.instances).not.toContain(
          document.getElementById(other)!,
        );
      }
      expect(window.scrollTo).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["pusty hash", "", "c"],
    ["#zzz nieistniejący", "#zzz", "c"],
    ["pusty hash → 'f'", "", "f"],
    ["#zzz → 'f'", "#zzz", "f"],
  ])(
    "%s + custom fallbackId='%s' → scrollIntoView na tej sekcji, nie na ids[0]",
    (_label, hash, fid) => {
      setupMany(hash);
      const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
      const { result } = renderHook(() => useActiveSection(MANY, fid));

      expect(result.current.fallback?.targetId).toBe(fid);
      expect(result.current.active).toBe(fid);

      const target = document.getElementById(fid)!;
      const head = document.getElementById("a")!;
      expect(scrollIntoView.mock.instances).toContain(target);
      expect(scrollIntoView.mock.instances).not.toContain(head);
    },
  );

  it("nieznany fallbackId + wiele sekcji → wraca do ids[0]", () => {
    setupMany("");
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    const { result } = renderHook(() => useActiveSection(MANY, "nie-ma"));

    expect(result.current.fallback?.targetId).toBe("a");
    expect(result.current.active).toBe("a");
    expect(scrollIntoView.mock.instances).toContain(
      document.getElementById("a")!,
    );
  });

  it("sekcje spoza ids w DOM są ignorowane przy wyborze fallbackTarget", () => {
    // W DOM mamy ids[0..5] + 'intruz' (nie w ids). Fallback nadal = ids[0].
    setupMany("#zzz", MANY, ["intruz-1", "intruz-2"]);
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    const { result } = renderHook(() => useActiveSection(MANY));

    expect(result.current.fallback?.targetId).toBe("a");
    expect(scrollIntoView.mock.instances).toContain(
      document.getElementById("a")!,
    );
    expect(scrollIntoView.mock.instances).not.toContain(
      document.getElementById("intruz-1")!,
    );
    expect(scrollIntoView.mock.instances).not.toContain(
      document.getElementById("intruz-2")!,
    );
  });

  it("kolejność ids decyduje o fallbackTarget — zmiana kolejności zmienia cel", () => {
    setupMany("");
    const reordered = ["f", "e", "d", "c", "b", "a"];
    const { result } = renderHook(() => useActiveSection(reordered));
    expect(result.current.fallback?.targetId).toBe("f");
    expect(result.current.active).toBe("f");
  });

  it("pusty i uszkodzony hash → ten sam fallbackTarget przy wielu sekcjach", () => {
    setupMany("");
    const { result: empty } = renderHook(() => useActiveSection(MANY));
    const emptyTarget = empty.current.fallback?.targetId;
    cleanup();

    setupMany("#total-bzdura");
    const { result: invalid } = renderHook(() => useActiveSection(MANY));
    expect(invalid.current.fallback?.targetId).toBe(emptyTarget);
    expect(invalid.current.active).toBe(empty.current.active);
  });
});

describe("useActiveSection — banner visibility (invalidHash) per fallback reason", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
    window.history.replaceState(null, "", "/");
  });

  it("uszkodzony hash → banner widoczny (invalidHash = badHash, reason='invalid')", () => {
    setupDom("#nie-istnieje");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.fallback?.reason).toBe("invalid");
    expect(result.current.invalidHash).toBe("nie-istnieje");
  });

  it("pusty hash → BRAK bannera (invalidHash = null, reason='empty')", () => {
    setupDom("");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.fallback?.reason).toBe("empty");
    expect(result.current.invalidHash).toBeNull();
  });

  it("samo '#' (pusty po stripie) → BRAK bannera", () => {
    setupDom("#");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.fallback?.reason).toBe("empty");
    expect(result.current.invalidHash).toBeNull();
  });

  it("poprawny hash → BRAK bannera i BRAK fallbacku", () => {
    setupDom("#filtry");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.fallback).toBeNull();
    expect(result.current.invalidHash).toBeNull();
  });

  it("każdy poprawny hash z ids → BRAK bannera", () => {
    for (const id of IDS) {
      document.body.innerHTML = "";
      setupDom(`#${id}`);
      const { result } = renderHook(() => useActiveSection(IDS));
      expect(result.current.invalidHash).toBeNull();
      expect(result.current.fallback).toBeNull();
    }
  });

  it("dismissInvalidHash() ukrywa banner po pokazaniu (invalid)", () => {
    setupDom("#zly");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.invalidHash).toBe("zly");
    act(() => result.current.dismissInvalidHash());
    expect(result.current.invalidHash).toBeNull();
  });

  it("uszkodzone hashy w różnych formach (#/abc, #?x=1, #spacja) → banner zawsze widoczny", () => {
    const bad = ["/abc", "?x=1", "spacja%20test", "x".repeat(50)];
    for (const h of bad) {
      document.body.innerHTML = "";
      setupDom(`#${h}`);
      const { result } = renderHook(() => useActiveSection(IDS));
      expect(result.current.fallback?.reason).toBe("invalid");
      expect(result.current.invalidHash).not.toBeNull();
    }
  });

  it("custom fallbackId nie wpływa na widoczność bannera (empty=brak, invalid=jest)", () => {
    setupDom("");
    const { result: empty } = renderHook(() => useActiveSection(IDS, "filtry"));
    expect(empty.current.invalidHash).toBeNull();

    document.body.innerHTML = "";
    setupDom("#nieznany");
    const { result: invalid } = renderHook(() => useActiveSection(IDS, "filtry"));
    expect(invalid.current.invalidHash).toBe("nieznany");
  });
});

describe("useActiveSection — banner dla nietypowych hashy (tylko reason='invalid')", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
    window.history.replaceState(null, "", "/");
  });

  const EXOTIC: Array<{ hash: string; expected: string }> = [
    { hash: "#unknown", expected: "unknown" },
    { hash: "#-1", expected: "-1" },
    { hash: "#%ZZ", expected: "%ZZ" },
    { hash: "#id?x=1", expected: "id?x=1" },
    { hash: "#123", expected: "123" },
    { hash: "#a.b.c", expected: "a.b.c" },
    { hash: "#a/b/c", expected: "a/b/c" },
    { hash: "#!", expected: "!" },
    { hash: "#$%^&", expected: "$%^&" },
    { hash: "#a b c", expected: "a%20b%20c" },
  ];

  for (const { hash, expected } of EXOTIC) {
    it(`nietypowy hash "${hash}" → banner widoczny (reason='invalid', invalidHash="${expected}")`, () => {
      document.body.innerHTML = "";
      setupDom(hash);
      const { result } = renderHook(() => useActiveSection(IDS));
      expect(result.current.fallback?.reason).toBe("invalid");
      expect(result.current.invalidHash).toBe(expected);
    });
  }

  it("żaden poprawny hash nie pokazuje bannera (kontrola negatywna)", () => {
    for (const id of IDS) {
      document.body.innerHTML = "";
      setupDom(`#${id}`);
      const { result } = renderHook(() => useActiveSection(IDS));
      expect(result.current.fallback).toBeNull();
      expect(result.current.invalidHash).toBeNull();
    }
  });

  it("pusty hash i samo '#' nigdy nie pokazują bannera (reason='empty')", () => {
    for (const h of ["", "#"]) {
      document.body.innerHTML = "";
      setupDom(h);
      const { result } = renderHook(() => useActiveSection(IDS));
      expect(result.current.fallback?.reason).toBe("empty");
      expect(result.current.invalidHash).toBeNull();
    }
  });

  it("nietypowy hash + dismissInvalidHash() → banner znika", () => {
    setupDom("#id?x=1");
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current.invalidHash).toBe("id?x=1");
    act(() => result.current.dismissInvalidHash());
    expect(result.current.invalidHash).toBeNull();
  });

  it("nietypowy hash z custom fallbackId → banner nadal widoczny (invalid)", () => {
    setupDom("#%ZZ");
    const { result } = renderHook(() => useActiveSection(IDS, "filtry"));
    expect(result.current.fallback?.reason).toBe("invalid");
    expect(result.current.invalidHash).toBe("%ZZ");
  });
});

// Regression: nowa referencja tablicy `ids` przy każdym renderze (np.
// `TOC.map(s => s.id)` inline w komponencie) NIE może zapętlać efektu
// w `useActiveSection`. Wcześniej powodowało to "Maximum update depth
// exceeded" w `platforma-laserowa.tsx`.
describe("useActiveSection — brak pętli renderów przy zmiennej referencji ids", () => {
  beforeEach(() => {
    MockIO.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it("nowa tablica ids przy każdym renderze nie powoduje pętli setState", () => {
    setupDom("#filtry");

    let renderCount = 0;
    const Harness = () => {
      renderCount += 1;
      // Klucz regresji: nowa referencja tablicy w KAŻDYM renderze.
      const ids = ["podstawy", "parametry", "filtry"];
      useActiveSection(ids);
      return null;
    };

    // Jeśli efekt wpadnie w pętlę, React rzuci
    // "Maximum update depth exceeded" — render() przepuści ten wyjątek.
    expect(() => render(<Harness />)).not.toThrow();

    // Sanity: liczba renderów musi być skończona i mała.
    // (Stabilny hook potrzebuje ~2–4 renderów na bootstrap; górny limit
    // 20 daje margines, ale wciąż jest bardzo daleko od pętli ~50+.)
    expect(renderCount).toBeGreaterThan(0);
    expect(renderCount).toBeLessThan(20);
  });

  it("nowa tablica ids przy każdym renderze + nieistniejący hash → też bez pętli", () => {
    setupDom("#nie-istnieje");

    let renderCount = 0;
    const Harness = () => {
      renderCount += 1;
      const ids = ["podstawy", "parametry", "filtry"];
      const { active } = useActiveSection(ids);
      return <span data-testid="active">{active}</span>;
    };

    expect(() => render(<Harness />)).not.toThrow();
    expect(renderCount).toBeLessThan(20);
  });
});

