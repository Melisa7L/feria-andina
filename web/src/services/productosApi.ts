export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  feriante: string;
  precio: number;
  stock: number;
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export async function obtenerProductos(): Promise<Producto[]> {
  const respuesta = await fetch(`${API_URL}/api/productos`);

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los productos de la feria');
  }

  const datos: unknown = await respuesta.json();
  return datos as Producto[];
}