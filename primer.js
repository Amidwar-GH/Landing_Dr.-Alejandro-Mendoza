document.addEventListener('DOMContentLoaded', () => {
    //1. ACTUALIZAR EL AÑO AUTOMATICAMENTE EN EL FOOTER
    const yearSpan=document.getElementById('year');
    if(yearSpan){
        yearSpan.textContent=new Date().getFullYear();
    }

    //2.Bloquear redireccion de los enlaces de  redes sociales
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link) => {
        link.addEventListener('click', (event) =>{
            event.preventDefault();
        });
    });


    const fadeElements =  document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver(
        (entries, obs) =>  {
            entries.forEach((entry) => {
                if(entry.isIntersecting){
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        {threshold: 0.15}
    );

    fadeElements.forEach((el)=> observer.observe(el));
});