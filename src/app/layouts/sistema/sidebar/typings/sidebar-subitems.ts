import { Type } from "@angular/core";

export type SidebarSubItem = Readonly<{
  label: string;
  route?: string;
  icon: Type<unknown>;
  disabled?: boolean;
}>;