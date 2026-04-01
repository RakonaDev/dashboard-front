import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, Type } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideChevronDown,
  LucidePanelLeft,
} from '@lucide/angular';
import { SidebarItem } from './typings/sidebar.items';
import { navigationSidebarItems } from './utils/sidebar-items';
import { AccordionModule } from 'primeng/accordion';


@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive, AccordionModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  @Input() open = true;
  @Output() readonly setOpen = new EventEmitter<boolean>();

  readonly panelIcon = LucidePanelLeft;
  readonly chevronDownIcon = LucideChevronDown;
  readonly navigationItems: SidebarItem[] = navigationSidebarItems

  readonly expandedGroups = new Set<string>(['Comercial']);

  toggleSidebar(): void {
    this.setOpen.emit(!this.open);
  }

  toggleGroup(itemLabel: string): void {
    if (!this.open) {
      this.setOpen.emit(true);
      this.expandedGroups.add(itemLabel);
      return;
    }

    if (this.expandedGroups.has(itemLabel)) {
      this.expandedGroups.delete(itemLabel);
      return;
    }

    this.expandedGroups.add(itemLabel);
  }

  isGroupExpanded(itemLabel: string): boolean {
    return this.expandedGroups.has(itemLabel);
  }
}
