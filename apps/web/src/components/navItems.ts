import items from "@/components/navItems.json";

export type NavItem = { href: string; label: string; icon: string; roles: string[] };
export const NAV_ITEMS: NavItem[] = items;
