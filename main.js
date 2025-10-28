function padrao() {
  // O tema é fixo pelo CSS. Função mantida para limpeza de código.
}

// A função 'exibirMensagem' (não fornecida no seu bloco, mas essencial) será usada no lugar de 'alert'.
// Reintroduzindo a função de forma simplificada para que o código compile, mas note que ela deve 
// estar completa no seu ambiente real para estilização adequada.
function exibirMensagem(mensagem, sucesso = true) {
  const msgElement = document.getElementById('api-result-message');
  if (msgElement) {
      msgElement.textContent = mensagem;
      // Lógica de estilização omitida para brevidade
  } else {
      // Uso console.log como fallback, pois 'alert' é proibido
      console.log(sucesso ? `[SUCESSO] ${mensagem}` : `[ERRO] ${mensagem}`);
  }
}

// --- Funções de Alerta (Mantidas e Ajustadas) ---
function conta() {
  exibirMensagem('Funcionalidade de login/conta em desenvolvimento.', false);
}

// --- Lógica de Formulários (Web3Forms Implementado) ---

/**
 * Envia os dados do formulário usando a API Web3Forms (requer chave de acesso).
 */
async function submitForm(formElement, successMessage, submitButton) {
    const formData = new FormData(formElement);
    const data = {};
    formData.forEach((value, key) => (data[key] = value));
    
    // Chave Web3Forms (ATENÇÃO: SUBSTITUA ESTE VALOR PELA SUA CHAVE REAL)
    data["access_key"] = "1f775380-c0fc-487e-b098-7e06d5a3083a"; 

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
    }

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            exibirMensagem(`✅ Sucesso! ${successMessage}`, true);
            formElement.reset(); 
        } else {
            // Trata erro da API (e.g., chave inválida, validação)
            const errorMessage = result.message || 'Ocorreu um problema no servidor Web3Forms.';
            exibirMensagem(`❌ Erro ao enviar: ${errorMessage}`, false);
        }
    } catch (error) {
        console.error('Erro de rede na requisição Web3Forms:', error);
        exibirMensagem('❌ Erro de rede. Por favor, tente novamente mais tarde.', false);
    } finally {
        if (submitButton) {
            // Determina o texto padrão do botão
            let defaultText = 'Enviar';
            if (formElement.id === 'newsletter-form') {
                defaultText = 'Enviar >';
            } else if (formElement.id === 'contact-form') {
                defaultText = 'Enviar Mensagem';
            }
            
            submitButton.disabled = false;
            submitButton.textContent = defaultText;
        }
    }
}

function setupNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        // Garantindo que a action do formulário não tente enviar para um endpoint real HTML
        // E garantindo que o botão tenha o tipo 'button' se estiver fora de um form
        newsletterForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            const submitButton = newsletterForm.querySelector('.btn_submit');
            submitForm(newsletterForm, 'Sua inscrição na Newsletter foi realizada com êxito!', submitButton);
        });
    }
}
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const submitButton = contactForm.querySelector('.contact-send-button');
            submitForm(contactForm, 'Sua mensagem foi enviada! Responderemos em breve.', submitButton);
        });
    }
}
// --- Template Data e Lógica de Renderização (Mantido) ---

const templates = [
    { id: 1, title: "Marketing Pro", category: "Marketing", description: "Template moderno para campanhas de marketing digital", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop", isPremium: false },
    { id: 2, title: "E-Shop Landing", category: "E-commerce", description: "Ideal para lançamento de produtos e lojas online", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop", isPremium: true },
    { id: 3, title: "Portfolio Clean", category: "Portfólio", description: "Destaque seus trabalhos com estilo e elegância", image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=600&fit=crop", isPremium: false },
    { id: 4, title: "Event Master", category: "Eventos", description: "Perfeito para promoção de eventos e conferências", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop", isPremium: false },
    { id: 5, title: "Course Builder", category: "Cursos", description: "Template profissional para cursos online", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop", isPremium: true },
    { id: 6, title: "SaaS Launch", category: "SaaS", description: "Lançamento de software e aplicações", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop", isPremium: true },
    { id: 7, title: "Lead Magnet", category: "Marketing", description: "Otimizado para captura de leads", image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop", isPremium: false },
    { id: 8, title: "Product Showcase", category: "E-commerce", description: "Mostre seus produtos de forma impactante", image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=600&fit=crop", isPremium: false },
    { id: 9, title: "Creative Studio", category: "Portfólio", description: "Para agências e profissionais criativos", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop", isPremium: true },
];

const categories = ["Todos", "Marketing", "E-commerce", "Portfólio", "Eventos", "Cursos", "SaaS"];
let selectedCategory = "Todos"; // Estado inicial

// Função para renderizar os cartões de template
function renderTemplates(category = selectedCategory) {
    const grid = document.getElementById('templates-grid');
    if (!grid) return;

    // 1. Filtragem
    const filteredTemplates = category === "Todos" 
        ? templates 
        : templates.filter(t => t.category === category);

    // 2. Mapeamento para HTML
    grid.innerHTML = filteredTemplates.map(template => `
        <div class="template-card group">
            <div class="image-wrapper">
                <img src="${template.image}" alt="${template.title}">
                <div class="hover-overlay">
                    <button class="btn-secondary preview-button" onclick="exibirMensagem('Pré-visualização do ${template.title}', true)">
                        👁️ Pré-visualizar
                    </button>
                </div>
                ${template.isPremium ? `
                    <span class="badge premium-badge">
                        ✨ Premium
                    </span>
                ` : ''}
            </div>
            <div class="card-content">
                <div class="title-row">
                    <h3>${template.title}</h3>
                    <span class="badge category-badge">
                        ${template.category}
                    </span>
                </div>
                <p class="description-text">${template.description}</p>
            </div>
            <div class="card-footer">
                <button class="btn-primary use-template-button" onclick="exibirMensagem('Usando o template: ${template.title}', true)">
                    Usar este Template
                </button>
            </div>
        </div>
    `).join('');
}

// Função para renderizar os botões de filtro
function renderCategoryFilters() {
    const filterContainer = document.getElementById('category-filter');
    if (!filterContainer) return;

    filterContainer.innerHTML = categories.map(category => `
        <button 
            class="filter-button ${selectedCategory === category ? 'active' : ''}"
            onclick="selectCategory('${category}')"
        >
            ${category}
        </button>
    `).join('');
}

// Função de controle de estado (chamada pelo onclick dos botões)
function selectCategory(category) {
    selectedCategory = category;
    renderCategoryFilters(); // Atualiza o botão ativo
    renderTemplates(category); // Renderiza os templates filtrados
}

// Inicialização da página de Serviços
function setupServicesPage() {
    if (document.getElementById('services-section')) {
        renderCategoryFilters();
        renderTemplates();
    }
}

// --- Inicialização Global ---
document.addEventListener('DOMContentLoaded', () => {
    padrao(); 
    setupNewsletterForm(); 
    setupContactForm(); 
    setupServicesPage(); // Inicializa a página de serviços (se for o caso)
});

function planos() {
    window.location.href = "planos.html";
}

// Função de estilo original (simplificada, mas mantida para evitar erros no código existente)
function alterarEstilo(corFundo, corTexto, corBorda) {
    // Esta função agora deve ser ajustada para interagir com as variáveis CSS
    // ou ser removida se o controle de tema for feito apenas pelo CSS base/media queries
    // Mantida por segurança, mas focando apenas no background para simular o tema
    document.body.style.background = corFundo;
    if (corTexto) {
        document.body.style.color = corTexto;
    }
    // Os estilos dos elementos internos são agora gerenciados pelo style.css e planos.css
}

// Chame a função padrão na inicialização para garantir que o gradiente inicial seja aplicado
document.addEventListener('DOMContentLoaded', padrao);