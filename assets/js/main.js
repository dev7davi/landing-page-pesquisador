// ---------------------------------
   
        // Função para rolar até a seção desejada
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault(); // Previne o comportamento padrão do link
    
                // Rola suavemente até o elemento alvo
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                
                });
            });
        }); 

// --------------------------------------



    // Seleciona o menu
    const menu = document.getElementById('menu');

    // Adiciona um evento que verifica a rolagem da página
    window.addEventListener('scroll', () => {
        // Se a rolagem for maior que 50px, adiciona a classe .scrolled
        if (window.scrollY >50) {
            menu.classList.add('scrolled');
        } else {
            // Se voltar ao topo, remove a classe .scrolled
            menu.classList.remove('scrolled');
        }
    });
    
    // ------------------------------------------
    
    // Função para detectar a rolagem e aplicar a classe "scrolled"
    function handleScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 110) {  // 150px de margem antes de ativar
                element.classList.add('scrolled1');
            } else {
                element.classList.remove('scrolled1'); // Opcional: remover classe ao rolar para fora
            }
        });
    }

    // Escuta o evento de rolagem
    window.addEventListener('scroll', handleScroll);
    
    // Executa a função ao carregar a página para verificar elementos que já estão visíveis
        window.addEventListener('load', handleScroll);

        // -----------------------------------------

  // -------- Código para o placeholder com efeito de escrita --------
    
    // Array de textos que queremos que apareçam como placeholder
const placeholderTexts = [
    "       John da Silva Rocha",
    "       Buscando...",
    "       Buscando...",
    "       Buscando...",

];

// Seleciona o campo de input
const inputField = document.getElementById('inputField');

// Verifica se o input existe antes de tentar executar o efeito
if (inputField) {
    let index = 0; // Índice para o texto atual
    let charIndex = 0; // Índice para o caractere atual
    const typingSpeed = 85; // Velocidade da digitação (em milissegundos)
    const resetDelay = 300; // Tempo de espera antes de reiniciar a animação (1 segundo)

    // Função que adiciona o efeito de escrita no placeholder
    function typePlaceholder() {
        const currentText = placeholderTexts[index]; // Texto atual
        if (charIndex < currentText.length) {
            // Adiciona uma letra ao placeholder a cada intervalo
            inputField.placeholder += currentText.charAt(charIndex);
            charIndex++;
            setTimeout(typePlaceholder, typingSpeed); // Chama a função repetidamente até completar o texto
        } else {
            // Espera um tempo e reinicia a animação com o próximo nome
            setTimeout(() => {
                inputField.placeholder = ""; // Limpa o placeholder
                charIndex = 0; // Reseta o índice de caracteres

                // Passa para o próximo nome no array, reiniciando se chegar ao final
                index = (index + 1) % placeholderTexts.length;

                // Reinicia a animação de escrita
                typePlaceholder();
            }, resetDelay);
        }
    }

    // Inicia a animação de escrita
    typePlaceholder();
}
// --------------------------------------