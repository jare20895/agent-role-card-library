import { ROLE_CARDS } from "../data/roles";
import type { RoleCard } from "../types";

export function filterRoles(taskFilter: string): RoleCard[] {
  if (taskFilter === "all") {
    return ROLE_CARDS;
  }
  return ROLE_CARDS.filter((role) => role.taskType === taskFilter);
}

export function selectRole(roleId: string | null, roles: RoleCard[]): RoleCard | null {
  if (roles.length === 0) {
    return null;
  }
  if (!roleId) {
    return roles[0];
  }
  return roles.find((role) => role.id === roleId) ?? roles[0];
}
