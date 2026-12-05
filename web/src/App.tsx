import { useEffect, useState } from 'react';
import { calcularTotal, type ItemCarrito } from './carrito/calcularTotal';
import { obtenerProductos, type Producto } from './services/productosApi';
import './styles.css';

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
  const [compraConfirmada, setCompraConfirmada] = useState<boolean>(false);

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
    setCompraConfirmada(false);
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

  function actualizarCantidad(productoId: number, delta: number): void {
    setCarrito((previo) =>
      previo
        .map((linea) =>
          linea.producto.id === productoId
            ? { ...linea, cantidad: Math.min(linea.cantidad + delta, linea.producto.stock) }
            : linea
        )
        .filter((linea) => linea.cantidad > 0)
    );
  }

  function confirmarPedido(): void {
    setCarrito([]);
    setCompraConfirmada(true);
  }

  const totalCarrito = calcularTotal(carrito);
  const cantidadItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <div>
      <header className="banner-superior">
        <div className="banner-contenido">
          <span className="etiqueta-feria">Producción Regional &amp; Artesanal</span>
          <h1>Feria Andina</h1>
          <p>Mercado directo de productores, cooperativas y artesanos del norte</p>
        </div>
      </header>

      <main className="contenedor">
        {avisoApi && <div className="aviso-demo">{avisoApi}</div>}

        <div className="layout-principal">
          <section>
            <div className="encabezado-seccion">
              <h2>Productos disponibles</h2>
              <span className="contador-productos">{productos.length} productos</span>
            </div>

            {cargando ? (
              <p>Cargando productos de la feria...</p>
            ) : (
              <ul className="grid-productos">
                {productos.map((prod) => (
                  <li key={prod.id} className="tarjeta-producto">
                    <div>
                      <div className="tarjeta-top">
                        <span className="badge-categoria">{prod.categoria}</span>
                        <span className="badge-stock">Stock: {prod.stock}</span>
                      </div>
                      <h3>{prod.nombre}</h3>
                      <p className="descripcion">{prod.descripcion}</p>
                      <p className="feriante">Feriante: <strong>{prod.feriante}</strong></p>
                    </div>

                    <div className="tarjeta-footer">
                      <span className="precio">${prod.precio.toLocaleString('es-AR')}</span>
                      <button
                        type="button"
                        className="btn-primario"
                        disabled={prod.stock === 0}
                        onClick={() => agregarAlCarrito(prod)}
                      >
                        + Agregar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <aside className="panel-carrito">
            <h2>Tu Carrito ({cantidadItems})</h2>

            {carrito.length === 0 ? (
              <p className="carrito-vacio">
                Aún no agregaste productos. Selecciona artículos del catálogo para armar tu pedido.
              </p>
            ) : (
              <>
                <ul className="lista-carrito">
                  {carrito.map((linea) => (
                    <li key={linea.producto.id} className="item-carrito">
                      <div className="item-info">
                        <strong>{linea.producto.nombre}</strong>
                        <span>
                          ${linea.precio.toLocaleString('es-AR')} c/u · Subtotal: $
                          {(linea.precio * linea.cantidad).toLocaleString('es-AR')}
                        </span>
                      </div>

                      <div className="controles-cantidad">
                        <button
                          type="button"
                          className="btn-mini"
                          aria-label="Restar unidad"
                          onClick={() => actualizarCantidad(linea.producto.id, -1)}
                        >
                          −
                        </button>
                        <span>{linea.cantidad}</span>
                        <button
                          type="button"
                          className="btn-mini"
                          aria-label="Sumar unidad"
                          onClick={() => actualizarCantidad(linea.producto.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="resumen-total">
                  <span>Total</span>
                  <span>${totalCarrito.toLocaleString('es-AR')}</span>
                </div>

                <div className="acciones-carrito">
                  <button type="button" className="btn-primario" onClick={confirmarPedido}>
                    Confirmar pedido
                  </button>
                  <button type="button" className="btn-secundario" onClick={() => setCarrito([])}>
                    Vaciar carrito
                  </button>
                </div>
              </>
            )}

            {compraConfirmada && (
              <div className="mensaje-compra">
                ¡Pedido registrado! Gracias por apoyar a los productores de la Feria Andina.
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;