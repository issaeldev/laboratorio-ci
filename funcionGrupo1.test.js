const { verificarLimite } = require('./funcionGrupo1');

describe('verificarLimite', () => {
  test('debe aceptar pedidos menores al límite', () => {
    const resultado = verificarLimite(6000);
    expect(resultado).toBe("Pedido aceptado");
  });

  test('debe aceptar pedidos exactamente en el límite', () => {
    const resultado = verificarLimite(5000);
    expect(resultado).toBe("Pedido aceptado");
  });

  test('debe rechazar pedidos mayores al límite', () => {
    const resultado = verificarLimite(5200);
    expect(resultado).toBe("Error: el pedido excede el límite permitido de S/5000");
  });
});
