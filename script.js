// script.js
// Este arquivo implementa funcionalidades para o site AmazonDev

/**
 * Aguarda o carregamento completo do DOM antes de executar o código
 * Isso garante que todos os elementos HTML estejam disponíveis para manipulação
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado - Iniciando scripts...');
    
    // Inicializa todas as funcionalidades
    inicializarMenuMobile();
    inicializarFormularioLogin();
    inicializarIconesFlutuantes();
    inicializarAnimacoes();
    inicializarModalAcessibilidade();
});

/**
 * Inicializa o menu mobile (hamburguer)
 * Responsável pela funcionalidade de toggle do menu em dispositivos móveis
 */
function inicializarMenuMobile() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.barranav ul');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            // Alterna a classe 'ativo' no menu
            navMenu.classList.toggle('ativo');
            
            // Atualiza o estado ARIA para acessibilidade
            const isExpanded = navMenu.classList.contains('ativo');
            menuToggle.setAttribute('aria-expanded', isExpanded);
            
            // Animação do ícone hamburguer para X
            menuToggle.classList.toggle('ativo');
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = document.querySelectorAll('.barranav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('ativo');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('ativo');
            });
        });
    }
}

/**
 * Inicializa o formulário de login com validação
 * Gerencia o evento de submit e valida os campos
 */
function inicializarFormularioLogin() {
    const formLogin = document.getElementById('form-login');
    
    if (formLogin) {
        formLogin.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão do formulário
            
            // Obtém os valores dos campos
            const email = formLogin.querySelector('input[type="email"]').value.trim();
            const senha = formLogin.querySelector('input[type="password"]').value.trim();
            
            // Valida os campos
            if (!validarEmail(email)) {
                exibirMensagem('Por favor, insira um e-mail válido.', 'erro');
                return;
            }
            
            if (senha.length < 6) {
                exibirMensagem('A senha deve ter pelo menos 6 caracteres.', 'erro');
                return;
            }
            
            // Simula o processo de login (em uma aplicação real, faria uma requisição AJAX)
            exibirMensagem('Login realizado com sucesso! Redirecionando...', 'sucesso');
            
            // Limpa o formulário após o sucesso
            formLogin.reset();
        });
    }
    
    // Configura o link de cadastro
    const linkCadastro = document.getElementById('link-cadastro');
    if (linkCadastro) {
        linkCadastro.addEventListener('click', function(event) {
            event.preventDefault();
            exibirMensagem('Sistema de cadastro em desenvolvimento! Em breve você poderá criar sua conta.', 'info');
        });
    }
}

/**
 * Inicializa os ícones flutuantes de acessibilidade e WhatsApp
 * Adiciona os event listeners para os ícones
 */
function inicializarIconesFlutuantes() {
    const iconAcessibilidade = document.querySelector('.icon.acessibilidade');
    const iconWhatsapp = document.querySelector('.icon.whatsapp');
    
    // Ícone de acessibilidade
    if (iconAcessibilidade) {
        iconAcessibilidade.addEventListener('click', function() {
            abrirModalAcessibilidade();
        });
        
        // Também responder à tecla Enter para acessibilidade
        iconAcessibilidade.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                abrirModalAcessibilidade();
            }
        });
    }
    
    // Ícone do WhatsApp
    if (iconWhatsapp) {
        iconWhatsapp.addEventListener('click', function() {
            window.open('https://wa.me/556924464294?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20AmazonDev', '_blank');
        });
        
        iconWhatsapp.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                window.open('https://wa.me/556924464294?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20AmazonDev', '_blank');
            }
        });
    }
}

/**
 * Inicializa animações de entrada para elementos
 * Usa a API Intersection Observer para animar elementos quando entram na viewport
 */
function inicializarAnimacoes() {
    const elementosParaAnimar = document.querySelectorAll('.amazondevs-texto, .amazondevs-imagem, .footer-section');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target); // Para de observar após a animação
                }
            });
        }, { threshold: 0.1 });
        
        elementosParaAnimar.forEach(elemento => {
            observer.observe(elemento);
        });
    } else {
        // Fallback para navegadores sem suporte a Intersection Observer
        elementosParaAnimar.forEach(elemento => {
            elemento.classList.add('fade-in');
        });
    }
}

/**
 * Inicializa o modal de acessibilidade
 * Configura o modal e seus event listeners
 */
function inicializarModalAcessibilidade() {
    const modal = document.getElementById('modal-acessibilidade');
    const fecharModal = document.querySelector('.fechar-modal');
    
    if (modal && fecharModal) {
        fecharModal.addEventListener('click', function() {
            fecharModalAcessibilidade();
        });
        
        // Fechar modal clicando fora do conteúdo
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                fecharModalAcessibilidade();
            }
        });
        
        // Fechar modal com a tecla Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && modal.style.display === 'flex') {
                fecharModalAcessibilidade();
            }
        });
    }
}

/**
 * Abre o modal de acessibilidade
 */
function abrirModalAcessibilidade() {
    const modal = document.getElementById('modal-acessibilidade');
    if (modal) {
        modal.style.display = 'flex';
        // Foca no botão de fechar para melhor acessibilidade
        const fecharModal = document.querySelector('.fechar-modal');
        if (fecharModal) fecharModal.focus();
    }
}

/**
 * Fecha o modal de acessibilidade
 */
function fecharModalAcessibilidade() {
    const modal = document.getElementById('modal-acessibilidade');
    if (modal) {
        modal.style.display = 'none';
    }
}

/**
 * Exibe uma mensagem para o usuário
 * @param {string} texto - O texto da mensagem a ser exibida
 * @param {string} tipo - O tipo da mensagem ('sucesso', 'erro', 'info')
 */
function exibirMensagem(texto, tipo = 'info') {
    // Remove mensagens existentes
    const mensagemExistente = document.querySelector('.mensagem-flutuante');
    if (mensagemExistente) {
        mensagemExistente.remove();
    }
    
    // Cria a nova mensagem
    const mensagem = document.createElement('div');
    mensagem.className = `mensagem-flutuante ${tipo}`;
    mensagem.textContent = texto;
    mensagem.setAttribute('role', 'alert');
    mensagem.setAttribute('aria-live', 'polite');
    
    // Estiliza a mensagem baseada no tipo
    const estilos = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        z-index: 2000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: fadeIn 0.3s ease;
    `;
    
    if (tipo === 'sucesso') {
        mensagem.style.cssText = estilos + 'background-color: #4CAF50;';
    } else if (tipo === 'erro') {
        mensagem.style.cssText = estilos + 'background-color: #F44336;';
    } else {
        mensagem.style.cssText = estilos + 'background-color: #2196F3;';
    }
    
    document.body.appendChild(mensagem);
    
    // Remove a mensagem após 5 segundos
    setTimeout(() => {
        if (mensagem.parentNode) {
            mensagem.style.animation = 'fadeOut 0.5s ease';
            setTimeout(() => {
                if (mensagem.parentNode) {
                    mensagem.remove();
                }
            }, 500);
        }
    }, 5000);
}

/**
 * Valida um endereço de e-mail
 * @param {string} email - O e-mail a ser validado
 * @returns {boolean} - Retorna true se o e-mail for válido
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Adiciona estilos para as animações de fadeIn e fadeOut
const estilosAnimacoes = document.createElement('style');
estilosAnimacoes.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(estilosAnimacoes);

function inicializarFuncionalidadesAcessibilidade() {
    const btnAumentar = document.getElementById('aumentar-fonte');
    const btnDiminuir = document.getElementById('diminuir-fonte');
    const btnContraste = document.getElementById('alto-contraste');
    const btnResetar = document.getElementById('resetar-acessibilidade');

    let tamanhoFonteAtual = 100; // Em porcentagem

    btnAumentar.addEventListener('click', () => {
        if (tamanhoFonteAtual < 150) {
            tamanhoFonteAtual += 10;
            document.body.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });

    btnDiminuir.addEventListener('click', () => {
        if (tamanhoFonteAtual > 80) {
            tamanhoFonteAtual -= 10;
            document.body.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });

    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('contraste-alto');
    });

    btnResetar.addEventListener('click', () => {
        tamanhoFonteAtual = 100;
        document.body.style.fontSize = '100%';
        document.body.classList.remove('contraste-alto');
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // ...
    inicializarModalAcessibilidade();
    inicializarFuncionalidadesAcessibilidade(); // <-- Aqui!
});
