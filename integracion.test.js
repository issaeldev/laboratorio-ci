const { calcularTotalPedido } = require('./pedido');
const { verificarLimite } = require('./funcionGrupo1');

describe('Integración: calcularTotalPedido + verificarLimite', () => {
  test('debe aceptar un pedido con total menor al límite después del descuento', () => {
    const productos = [
      { nombre: 'Teclado', precio: 200, cantidad: 5 }, // 1000
      { nombre: 'Mouse', precio: 100, cantidad: 10 }   // 1000
    ];
    const descuento = 10; // total esperado: 1800
    const total = calcularTotalPedido(productos, descuento);
    const resultado = verificarLimite(total);
    expect(resultado).toBe("Pedido aceptado");
  });

  test('debe rechazar un pedido cuyo total excede el límite después del descuento', () => {
    const productos = [
      { nombre: 'Laptop', precio: 2600, cantidad: 2 }, // subtotal 5200
    ];
    const descuento = 0; // total 5200
    const total = calcularTotalPedido(productos, descuento);
    const resultado = verificarLimite(total);
    expect(resultado).toBe("Error: el pedido excede el límite permitido de S/5000");
  });

  test('debe propagar errores si no hay productos válidos', () => {
    const productos = [];
    const descuento = 10;
    const total = calcularTotalPedido(productos, descuento);
    expect(total).toBe("Error: no hay productos en el pedido");
  });
});
