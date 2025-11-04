function verificarLimite(total) {
  const LIMITE = 5000;
  if (total > LIMITE) {
    return "Error: el pedido excede el límite permitido de S/5000";
  }
  return "Pedido aceptado";
}

module.exports = { verificarLimite };
