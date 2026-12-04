import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getHomeStaticViewModel } from "./homeFixture";
import { HomeView } from "./HomeView";
import { useEditorialAdvice } from "./useEditorialAdvice";

vi.mock("./useEditorialAdvice", () => ({ useEditorialAdvice: vi.fn() }));

const published = { type: "advice", title: "Porta un ombrello", message: "Pioggia nel pomeriggio." };

function renderHome(language, officialAlert = null) {
  const model = getHomeStaticViewModel(language);
  return renderToStaticMarkup(<HomeView language={language} model={{
    ...model, officialAlert, weather: { ...model.weather, alertSummary: null },
  }} />);
}

afterEach(() => vi.mocked(useEditorialAdvice).mockReset());

describe("Home editorial advice", () => {
  it("places reviewed Italian copy only inside the advice area", () => {
    vi.mocked(useEditorialAdvice).mockReturnValue(published);
    const markup = renderHome("it");
    expect(markup).toContain('data-advice-source="editorial"');
    expect(markup).toContain("Porta un ombrello");
    expect(markup).toContain("Pioggia nel pomeriggio.");
    expect(markup).toContain("mf-home-bulletin-card__headline");
    expect(useEditorialAdvice).toHaveBeenCalledWith({ enabled: true });
  });

  it("keeps automatic advice in Friulian until reviewed Friulian text exists", () => {
    vi.mocked(useEditorialAdvice).mockReturnValue(published);
    const markup = renderHome("fur");
    expect(markup).not.toContain('data-advice-source="editorial"');
    expect(markup).not.toContain("Porta un ombrello");
    expect(useEditorialAdvice).toHaveBeenCalledWith({ enabled: false });
  });

  it("gives the official alert precedence over a published advice", () => {
    vi.mocked(useEditorialAdvice).mockReturnValue(published);
    const markup = renderHome("it", {
      label: "Allerta arancione", tone: "orange", text: "Temporali forti.",
    });
    expect(markup).toContain('data-alert-tone="orange"');
    expect(markup).not.toContain('data-advice-source="editorial"');
    expect(useEditorialAdvice).toHaveBeenCalledWith({ enabled: false });
  });
});
