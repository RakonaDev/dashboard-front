import { LucideBoxes, LucideLayoutDashboard, LucidePackage, LucideSettings, LucideShieldCheck, LucideShoppingBag, LucideUsers } from "@lucide/angular";
import { SidebarItem } from "../typings/sidebar.items";
import { APP_ROUTE_PATHS } from "../../../../core/routes";

export const navigationSidebarItems: SidebarItem[] = [
    {
      label: 'Dashboard',
      description: 'Resumen general del sistema',
      shortLabel: 'DB',
      icon: LucideLayoutDashboard,
      route: `/${APP_ROUTE_PATHS.dashboard}`,
      exact: true,
    },
    {
      label: 'Comercial',
      description: 'Ventas, catalogo y pedidos',
      shortLabel: 'CM',
      icon: LucideShoppingBag,
      children: [
        {
          label: 'Productos',
          icon: LucidePackage,
          disabled: true,
        },
        {
          label: 'Inventario',
          icon: LucideBoxes,
          disabled: true,
        },
      ],
      badge: '2',
    },
    {
      label: 'Administracion',
      description: 'Usuarios, permisos y ajustes',
      shortLabel: 'AD',
      icon: LucideSettings,
      children: [
        {
          label: 'Usuarios',
          icon: LucideUsers,
          disabled: true,
        },
        {
          label: 'Seguridad',
          icon: LucideShieldCheck,
          disabled: true,
        },
      ],
    },
  ];