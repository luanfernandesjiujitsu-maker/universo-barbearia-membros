exports.handler = async (event, context) => {
  // Garantia de que aceitamos apenas POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Método Não Permitido",
    };
  }

  try {
    const payload = JSON.parse(event.body);

    // --- LOG PARA IDENTIFICAR O EVENTO (VISÍVEL NO PAINEL DO NETLIFY) ---
    console.log('\n--- 🔔 NOVO EVENTO RECEBIDO DA KIWIFY ---');
    console.log(`Evento: ${payload.order_status ? payload.order_status.toUpperCase() : 'Não informado'}`);
    
    if(payload.customer) {
        console.log(`Aluno: ${payload.customer.name}`);
        console.log(`E-mail: ${payload.customer.email}`);
    }

    if(payload.product) {
        console.log(`Produto: ${payload.product.title}`);
        console.log(`Valor Cobrado: R$ ${payload.product.amount}`);
    }

    // --- LÓGICA DE ACESSO (PARA ADICIONAR NO FUTURO) ---
    if (payload.order_status === 'paid') {
        console.log('✅ COMPRA APROVADA: Acesso liberado!');
    } else if (payload.order_status === 'refunded') {
        console.log('🚨 REEMBOLSO: Acesso suspenso.');
    }

    console.log('-----------------------------------------\n');

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // CORS para facilitar testes
      },
      body: JSON.stringify({ status: "ok", message: "Webhook processado com sucesso pelo Netlify" }),
    };

  } catch (error) {
    console.error('Erro no processamento do Webhook:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ status: "error", message: "Erro interno no processamento" }),
    };
  }
};
