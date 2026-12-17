import { describe, expect, it } from "bun:test";
import { normalizeHeaderLayout } from "../site-header/layout-options";
import { normalizeFeedCardVariant } from "../feed-card-options";
import { getHeaderLayoutDefinition } from "../site-header/layout-registry";
import { SPONSOR } from "../../sponsor";

describe("cz skin defaults", () => {
  it("uses the cz header layout when nothing or an unknown value is set", () => {
    expect(normalizeHeaderLayout(undefined)).toBe("cz");
    expect(normalizeHeaderLayout("unknown")).toBe("cz");
    expect(normalizeHeaderLayout("classic")).toBe("classic");
    expect(getHeaderLayoutDefinition("cz").kind).toBe("top");
  });

  it("uses the window feed card by default", () => {
    expect(normalizeFeedCardVariant("")).toBe("window");
    expect(normalizeFeedCardVariant("editorial")).toBe("editorial");
  });

  it("has a sponsor link that opens over https", () => {
    expect(SPONSOR.url.startsWith("https://")).toBe(true);
    expect(SPONSOR.name.length).toBeGreaterThan(0);
  });
});
