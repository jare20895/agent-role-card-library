import { describe, expect, it } from "vitest";

import { filterRoles, selectRole } from "./roles";

describe("filterRoles", () => {
  it("returns all roles for the all filter", () => {
    expect(filterRoles("all")).toHaveLength(6);
  });

  it("filters roles by task type", () => {
    const roles = filterRoles("testing");
    expect(roles).toHaveLength(1);
    expect(roles[0]?.id).toBe("tester");
  });
});

describe("selectRole", () => {
  it("defaults to the first visible role", () => {
    const roles = filterRoles("analysis");
    expect(selectRole(null, roles)?.id).toBe("analyst");
  });

  it("falls back to the first visible role when the selected role is filtered out", () => {
    const roles = filterRoles("quality");
    expect(selectRole("researcher", roles)?.id).toBe("reviewer");
  });
});
