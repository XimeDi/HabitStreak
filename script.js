document.addEventListener('DOMContentLoaded', () => {
    const mainCta = document.getElementById('main-cta');
    const finalCta = document.getElementById('final-cta-button');
    const headerCta = document.querySelector('.header-cta');

    const handleCtaClick = (event) => {
        event.preventDefault();
        alert('¡Genial! Redirigiendo a la página de Registro/App. Empieza a construir tu racha.');
        // redirección a la página de registro real:
        // window.location.href = '/registro';
    };

    if (mainCta) {
        mainCta.addEventListener('click', handleCtaClick);
    }
    if (finalCta) {
        finalCta.addEventListener('click', handleCtaClick);
    }
    if (headerCta) {
        headerCta.addEventListener('click', handleCtaClick);
    }
});