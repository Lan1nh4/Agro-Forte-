// Função para abrir a janela explicativa (Modal)
function abrirModal(idModal) {
    const janelaModal = document.getElementById(idModal);
    if (janelaModal) {
        janelaModal.style.display = "flex";
    } else {
        console.error("Erro: Não foi possível encontrar a janela com o ID: " + idModal);
    }
}

// Função para fechar a janela explicativa (Modal)
function fecharModal(idModal) {
    const janelaModal = document.getElementById(idModal);
    if (janelaModal) {
        janelaModal.style.display = "none";
    }
}

// Função específica para abrir o vídeo principal (Botão Saiba Mais)
function abrirVideo() {
    const modalVideo = document.getElementById('modal-video');
    if (modalVideo) {
        modalVideo.style.display = "flex";
    }
}

// Função para fechar o vídeo e parar o áudio de fundo
function fecharVideo() {
    const modalVideo = document.getElementById('modal-video');
    if (modalVideo) {
        modalVideo.style.display = "none";
        const iframe = modalVideo.querySelector('iframe');
        if (iframe) {
            const src = iframe.src;
            iframe.src = src; 
        }
    }
}

// Fecha qualquer janela aberta caso o usuário clique fora dela (na área escura)
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        
        // Se a janela fechada for a do vídeo, reseta o player para o som parar
        const iframe = event.target.querySelector('iframe');
        if (iframe) {
            const src = iframe.src;
            iframe.src = src;
        }
    }
}