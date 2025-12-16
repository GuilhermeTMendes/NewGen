// ===================== VARIÁVEIS GLOBAIS =====================
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// ===================== MENU HAMBURGUER =====================
function toggleMenu() {
    const menu = document.getElementById('menuLateral');
    let overlay = document.getElementById('menuOverlay');

    if (!menu) {
        const menuHTML = `
            <div class="menu-lateral" id="menuLateral">
                <a href="Contato.html" onclick="fecharMenu()">Contato</a>
                <a href="Sobre.html" onclick="fecharMenu()">Sobre</a>
                <a href="carrinho.html" onclick="fecharMenu()">Carrinho</a>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', menuHTML);
    }

    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'menuOverlay';
        overlay.className = 'menu-overlay';
        document.body.appendChild(overlay);
        overlay.onclick = toggleMenu;
    }

    const menuElement = document.getElementById('menuLateral');
    
    if (menuElement.classList.contains('active')) {
        menuElement.classList.remove('active');
        overlay.classList.remove('active');
    } else {
        menuElement.classList.add('active');
        overlay.classList.add('active');
    }
}

function fecharMenu() {
    const menu = document.getElementById('menuLateral');
    const overlay = document.getElementById('menuOverlay');
    
    if (menu) menu.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

// ===================== FUNÇÕES DO CARRINHO =====================
function atualizarContador() {
    try {
        const carrinhoAtual = JSON.parse(localStorage.getItem('carrinho')) || [];
        const totalItens = carrinhoAtual.reduce((acc, item) => acc + item.quantidade, 0);
        const contadores = document.querySelectorAll('.cart-counter');
        
        contadores.forEach(contador => {
            if (contador) {
                contador.textContent = totalItens;
                contador.style.display = totalItens > 0 ? 'inline-flex' : 'none';
            }
        });
    } catch (error) {
        console.error('Erro ao atualizar contador:', error);
    }
}

function adicionarCarrinho(nome, preco, imagem = '', descricao = '') {
    try {
        // Carregar carrinho atual do localStorage
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        
        // Converter preço para número
        let precoNum;
        if (typeof preco === 'string') {
            precoNum = parseFloat(
                preco.replace('R$', '')
                     .replace(/\./g, '')
                     .replace(',', '.')
                     .trim()
            );
        } else {
            precoNum = preco;
        }
        
        // Verificar se já existe no carrinho
        const itemExistente = carrinho.find(item => item.nome === nome);
        
        if (itemExistente) {
            itemExistente.quantidade += 1;
        } else {
            carrinho.push({
                nome: nome,
                preco: precoNum,
                quantidade: 1,
                imagem: imagem,
                descricao: descricao
            });
        }
        
        // Salvar no localStorage
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        
        // Atualizar contador
        atualizarContador();
        
        // Mostrar mensagem
        alert(`✅ ${nome}\nAdicionado ao carrinho! 🚀\nPreço: R$ ${precoNum.toFixed(2).replace('.', ',')}`);
        
        return false;
    } catch (error) {
        console.error('Erro ao adicionar ao carrinho:', error);
        alert('❌ Erro ao adicionar produto ao carrinho!');
        return false;
    }
}

function removerDoCarrinho(nome) {
    try {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        const index = carrinho.findIndex(item => item.nome === nome);
        
        if (index !== -1) {
            carrinho.splice(index, 1);
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            atualizarContador();
            
            // Recarregar a página do carrinho se estivermos nela
            if (window.location.pathname.includes('carrinho.html') || 
                window.location.href.includes('carrinho.html')) {
                location.reload();
            }
        } else {
            alert('❌ Item não encontrado no carrinho!');
        }
    } catch (error) {
        console.error('Erro ao remover do carrinho:', error);
        alert('❌ Erro ao remover item do carrinho!');
    }
}

function alterarQuantidade(nome, delta) {
    try {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        const item = carrinho.find(i => i.nome === nome);
        
        if (item) {
            const novaQuantidade = item.quantidade + delta;
            
            if (novaQuantidade <= 0) {
                removerDoCarrinho(nome);
            } else {
                item.quantidade = novaQuantidade;
                localStorage.setItem('carrinho', JSON.stringify(carrinho));
                atualizarContador();
                
                if (window.location.pathname.includes('carrinho.html') || 
                    window.location.href.includes('carrinho.html')) {
                    location.reload();
                }
            }
        }
    } catch (error) {
        console.error('Erro ao alterar quantidade:', error);
    }
}

function esvaziarCarrinho() {
    try {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        
        if (carrinho.length === 0) {
            alert('🛒 Seu carrinho já está vazio!');
            return;
        }
        
        if (confirm('⚠️ Tem certeza que deseja esvaziar todo o carrinho?\nEsta ação não pode ser desfeita.')) {
            localStorage.setItem('carrinho', JSON.stringify([]));
            atualizarContador();
            
            if (window.location.pathname.includes('carrinho.html') || 
                window.location.href.includes('carrinho.html')) {
                location.reload();
            } else {
                alert('✅ Carrinho esvaziado com sucesso!');
            }
        }
    } catch (error) {
        console.error('Erro ao esvaziar carrinho:', error);
        alert('❌ Erro ao esvaziar carrinho!');
    }
}

function finalizarCompra() {
    try {
        const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        
        if (carrinho.length === 0) {
            alert('🛒 Seu carrinho está vazio!\nAdicione produtos antes de finalizar.');
            return false;
        }
        
        const total = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
        const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
        
        if (confirm(`🎉 Confirmar compra?\n\nTotal: R$ ${total.toFixed(2).replace('.', ',')}\nItens: ${totalItens}\n\nObrigado por comprar na NewGen!`)) {
            localStorage.setItem('carrinho', JSON.stringify([]));
            atualizarContador();
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
            
            alert('✅ Compra finalizada com sucesso!\nObrigado por comprar na NewGen Store! 🚀');
        }
        
        return false;
    } catch (error) {
        console.error('Erro ao finalizar compra:', error);
        alert('❌ Erro ao finalizar compra!');
        return false;
    }
}

// ===================== FUNÇÕES DE LOGIN =====================
function fazerLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email-login').value;
    const senha = document.getElementById('senha-login').value;
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email === email && user.senha === senha) {
        localStorage.setItem('loggedIn', 'true');
        alert('✅ Login realizado com sucesso! 🚀');
        window.location.href = 'index.html';
    } else {
        alert('❌ Email ou senha incorretos!');
    }
}

function cadastrar(event) {
    event.preventDefault();
    const nome = document.querySelector('input[placeholder="Nome completo"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const senha = document.getElementById('senha-cadastro').value;
    const confirmar = document.getElementById('confirmar-senha').value;
    
    if (senha !== confirmar) {
        alert('❌ As senhas não coincidem!');
        return;
    }
    
    const user = { nome, email, senha };
    localStorage.setItem('user', JSON.stringify(user));
    alert('✅ Conta criada com sucesso! Agora faça login.');
    window.location.href = 'login.html';
}

// ===================== INICIALIZAÇÃO =====================
function inicializar() {
    // Atualizar contador do carrinho
    atualizarContador();
    
    // Configurar botão hamburguer
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.style.display = 'flex';
        menuToggle.onclick = toggleMenu;
    }
    
    // Garantir que os botões "Comprar Agora" estão configurados
    const botoesComprar = document.querySelectorAll('.btn-comprar');
    botoesComprar.forEach(botao => {
        if (!botao.getAttribute('onclick') && !botao.getAttribute('href')) {
            botao.style.marginLeft = 'auto';
            botao.style.marginRight = 'auto';
            botao.style.display = 'block';
        }
    });
    
    console.log('Sistema inicializado - Carrinho atual:', JSON.parse(localStorage.getItem('carrinho')) || []);
}

// ===================== EVENT LISTENERS =====================
document.addEventListener('DOMContentLoaded', inicializar);

// Atualizar contador também quando a página carrega completamente
window.addEventListener('load', atualizarContador);

// Tornar funções globais
window.toggleMenu = toggleMenu;
window.fecharMenu = fecharMenu;
window.adicionarCarrinho = adicionarCarrinho;
window.removerDoCarrinho = removerDoCarrinho;
window.alterarQuantidade = alterarQuantidade;
window.esvaziarCarrinho = esvaziarCarrinho;
window.finalizarCompra = finalizarCompra;
window.fazerLogin = fazerLogin;
window.cadastrar = cadastrar;
window.atualizarContador = atualizarContador;

// Adicione ao final do script.js
function centralizarBotoes() {
    console.log('Centralizando botões...');
    
    // Centralizar botões "Comprar Agora" em cards
    const botoesCards = document.querySelectorAll('.card .btn-comprar, .card-promo .btn-comprar');
    botoesCards.forEach(botao => {
        if (botao.closest('.card') || botao.closest('.card-promo')) {
            botao.style.cssText = `
                display: block !important;
                margin-left: auto !important;
                margin-right: auto !important;
                margin-top: 20px !important;
                margin-bottom: 10px !important;
                width: 85% !important;
                max-width: 250px !important;
                text-align: center !important;
                position: relative !important;
                left: 0 !important;
                transform: none !important;
            `;
            
            // Garantir que o card tem display flex
            const card = botao.closest('.card') || botao.closest('.card-promo');
            if (card) {
                card.style.display = 'flex';
                card.style.flexDirection = 'column';
            }
        }
    });
}

// Executar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    inicializar();
    setTimeout(centralizarBotoes, 100); // Aguardar um pouco
});

// Executar também quando a página terminar de carregar
window.addEventListener('load', function() {
    setTimeout(centralizarBotoes, 300);
});

// Executar quando a janela for redimensionada
window.addEventListener('resize', centralizarBotoes);