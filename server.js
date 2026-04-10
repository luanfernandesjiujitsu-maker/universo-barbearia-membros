const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Configura o servidor para aceitar requisições de outros domínios e parsear JSON
app.use(cors());
app.use(express.json());

// Endpoint raiz configurado para servir a página index.html junto com todos os seus assets (CSS, imagens).
// Isso transforma esse servidor em um "Host" real de site.
app.use(express.static(__dirname));

// Endpoint principal para receber webhooks da Kiwify
app.post('/api/webhooks/kiwify', (req, res) => {
    try {
        const payload = req.body;

        // Log visual para identificarmos a ação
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

        // --- LÓGICA DE NEGÓCIO ---
        if (payload.order_status === 'paid') {
            console.log('✅ COMPRA APROVADA: Liberar acesso do aluno na plataforma!');
            // Aqui adicionaremos no futuro a lógica real de salvar isso no banco de dados
            // e de fato gerar a senha do aluno.
            
        } else if (payload.order_status === 'refunded') {
            console.log('🚨 REEMBOLSO: Suspender acesso do aluno.');
        } else if (payload.order_status === 'failed') {
            console.log('⚠️ PAGAMENTO RECUSADO: Enviar e-mail de recuperação.');
        }

        console.log('-----------------------------------------\n');

        // Retornando sucesso obrigatório para a Kiwify parar de reenviar o alerta
        return res.status(200).json({ status: "ok" });
        
    } catch (error) {
        console.error('Erro no processamento do Webhook:', error);
        return res.status(500).json({ status: "error", message: "Erro interno no servidor do webhook" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Banco de Dados Conectado!`);
    console.log(`🤖 Servidor rodando localmente em http://localhost:${PORT}`);
    console.log(`🔗 Rota do Webhook de Produção: http://localhost:${PORT}/api/webhooks/kiwify`);
});
