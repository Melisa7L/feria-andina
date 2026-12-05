import { useEffect, useState } from 'react';
import { calcularTotal, type ItemCarrito } from './carrito/calcularTotal';
import { obtenerProductos, type Producto } from './services/productosApi';

interface LineaCarrito extends ItemCarrito {
  producto: Producto;
}

const PRODUCTOS_DEMO: Producto[] = [
  {
    id: 1,
    nombre: 'Quinua Real Orgánica 1kg',
    descripcion: 'Cosecha agroecológica de altura',
    categoria: 'Granos y Cereales',
    feriante: 'Cooperativa Quebrada',
    precio: 4500,
    stock: 30,
  },
  {
    id: 2,
    nombre: 'Aguayo Tejido a Mano',
    descripcion: 'Tejido tradicional en telar con tintes naturales',
    categoria: 'Textiles',
    feriante: 'Artesanas de la Puna',
    precio: 18500,
    stock: 10,
  },
];

export function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [carrito, setCarrito] = useState<LineaCarrito[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [avisoApi, setAvisoApi] = useState<string>('');

  useEffect(() => {
    let activo = true;

    obtenerProductos()
      .then((lista) => {
        if (activo) {
          setProductos(lista);
          setAvisoApi('');
        }
      })
      .catch(() => {
        if (activo) {
          setProductos(PRODUCTOS_DEMO);
          setAvisoApi('Mostrando catálogo local (inicia la API en puerto 3000 para ver PostgreSQL).');
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  function agregarAlCarrito(producto: Producto): void {
    setCarrito((previo) => {
      const existente = previo.find((linea) => linea.producto.id === producto.id);
      if (existente) {
        return previo.map((linea) =>
          linea.producto.id === producto.id
            ? { ...linea, cantidad: Math.min(linea.cantidad + 1, producto.stock) }
            : linea
        );
      }
      return [...previo, { producto, precio: producto.precio, cantidad: 1 }];
    });
  }

  function quitarDelCarrito(productoId: number): void {
    setCarrito((previo) => previo.filter((linea) => linea.producto.id !== productoId));
  }

  const totalCarrito = calcularTotal(carrito);

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <header style={{ borderBottom: '2px solid #8b3a2b', marginBottom: '1.5rem' }}>
        <h1>Feria Andina</h1>
        <p>Mercado de productores y artesanos regionales</p>
      </header>

      {avisoApi && (
        <p style={{ background: '#fff3cd', padding: '0.75rem', borderRadius: '6px' }}>{avisoApi}</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <section>
          <h2>Productos disponibles</h2>
          {cargando ? (
            <p>Cargando productos...</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '1rem' }}>
              {productos.map((prod) => (
                <li
                  key={prod.id}
                  style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem' }}
                >
                  <strong>{prod.nombre}</strong> — <span>${prod.precio.toLocaleString('es-AR')}</span>
                  <p style={{ margin: '0.4rem 0', color: '#555' }}>{prod.descripcion}</p>
                  <small>
                    Categoría: {prod.categoria} | Feriante: {prod.feriante} | Stock: {prod.stock}
                  </small>
                  <div style={{ marginTop: '0.75rem' }}>
                    <button
                      type="button"
                      disabled={prod.stock === 0}
                      onClick={() => agregarAlCarrito(prod)}
                    >
                      Agregar al carrito
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', height: 'fit-content' }}>
          <h2>Tu Carrito</h2>
          {carrito.length === 0 ? (
            <p>El carrito está vacío.</p>
          ) : (
            <>
              <ul style={{ paddingLeft: '1.2rem' }}>
                {carrito.map((linea) => (
                  <li key={linea.producto.id} style={{ marginBottom: '0.5rem' }}>
                    {linea.producto.nombre} x{linea.cantidad} (${(linea.precio * linea.cantidad).toLocaleString('es-AR')})
                    <button
                      type="button"
                      onClick={() => quitarDelCarrito(linea.producto.id)}
                      style={{ marginLeft: '0.5rem' }}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
              <hr />
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                Total: ${totalCarrito.toLocaleString('es-AR')}
              </p>
              <button type="button" onClick={() => setCarrito([])}>
                Vaciar carrito
              </button>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}

export default App;