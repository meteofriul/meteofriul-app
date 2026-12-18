// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchEditorialAdvice } from "../../services/editorialAdvice";
import { useEditorialAdvice } from "./useEditorialAdvice";

vi.mock("../../services/editorialAdvice", async (importOriginal) => ({
  ...await importOriginal(), fetchEditorialAdvice: vi.fn(),
}));

const published = { id: "draft_123", type: "advice", title: "Ombrello",
  message: "Pioggia", endAt: "2099-01-01T00:00:00Z" };

function Probe({ enabled }) {
  const advice = useEditorialAdvice({ enabled });
  return <span>{advice?.title || "automatico"}</span>;
}

afterEach(() => vi.mocked(fetchEditorialAdvice).mockReset());

describe("useEditorialAdvice", () => {
  it("does not fetch while off and does not reuse an old publication after reactivation", async () => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    const container = document.createElement("div");
    const root = createRoot(container);
    let resolveSecond;
    vi.mocked(fetchEditorialAdvice)
      .mockResolvedValueOnce({ item: published, nextChangeAt: null })
      .mockImplementationOnce(() => new Promise((resolve) => { resolveSecond = resolve; }));

    await act(async () => { root.render(<Probe enabled={false} />); });
    expect(fetchEditorialAdvice).not.toHaveBeenCalled();
    await act(async () => { root.render(<Probe enabled />); });
    expect(container.textContent).toBe("Ombrello");
    await act(async () => { root.render(<Probe enabled={false} />); });
    expect(container.textContent).toBe("automatico");
    await act(async () => { root.render(<Probe enabled />); });
    expect(container.textContent).toBe("automatico");
    await act(async () => { resolveSecond({ item: null, nextChangeAt: null }); });
    expect(container.textContent).toBe("automatico");
    await act(async () => { root.unmount(); });
    delete globalThis.IS_REACT_ACT_ENVIRONMENT;
  });
});
