function toggleAccordion(index) {
    const contents = document.querySelectorAll('.accordion-content');
    const icons = document.querySelectorAll('.accordion-button i');

    contents.forEach((content, i) => {
        if (i + 1 === index) {
            if (content.classList.contains('show')) {
                content.classList.remove('show');
                icons[i].classList.remove('rotate');
            } else {
                content.classList.add('show');
                icons[i].classList.add('rotate');
            }
        } else {
            content.classList.remove('show');
            icons[i].classList.remove('rotate');
        }
    });
}
