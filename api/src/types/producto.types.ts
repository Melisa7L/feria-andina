export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  feriante: string;
  precio: number;
  stock: number;
}

export interface CrearProductoDTO {
  nombre: string;
  descripcion?: string;
  categoria: string;
  feriante: string;
  precio: number;
  stock: number;
}