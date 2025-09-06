document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.getElementById('name');
    const name = 'Deo Chuanito';
    let index = 0;

    function typeWriter() {
        if (index < name.length) {
            nameElement.textContent += name.charAt(index);
            index++;
            setTimeout(typeWriter, 150); // Adjust speed here
        }
    }

    typeWriter();
});
