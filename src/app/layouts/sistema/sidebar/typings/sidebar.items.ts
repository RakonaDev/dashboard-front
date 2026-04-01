import { Type } from "@angular/core";
import { SidebarSubItem } from "./sidebar-subitems";

export type SidebarItem = Readonly<{
  label: string;
  description: string;
  shortLabel: string;
  icon: Type<unknown>;
  route?: string;
  exact?: boolean;
  disabled?: boolean;
  badge?: string;
  children?: readonly SidebarSubItem[];
}>;