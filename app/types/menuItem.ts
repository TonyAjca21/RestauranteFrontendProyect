export interface CategoriaItems {
  idcategoriaMenu: number;
  nombreCategoria: string;
  descripcionCategoria: string;
  observacionCategoria: string;
  menus: MenuItems[];
}

export interface MenuItems {
  idMenu: number;
  nombreMenu: string;
  descripcionMenu: string; 
  precioMenu: number;      
  nombreEstado: string;
  fechaRegistro: string;
}