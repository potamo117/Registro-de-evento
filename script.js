document.addEventListener('DOMContentLoaded', () => {
    // Scroll Entrance Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible to run it only once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.fade-in-element').forEach(el => {
        observer.observe(el);
    });

    // Form validation and handling
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    const ctaButton = form.querySelector('.cta-button');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Basic validation
        form.querySelectorAll('input, select').forEach(field => {
            const group = field.parentElement;
            if (!field.value.trim()) {
                group.classList.add('error');
                isValid = false;
            } else {
                group.classList.remove('error');
            }
        });

        // Email specific validation
        const emailField = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailField.value && !emailRegex.test(emailField.value.trim())) {
            emailField.parentElement.classList.add('error');
            emailField.nextElementSibling.innerText = "Correo inválido (ejemplo@correo.com)";
            isValid = false;
        } else if (emailField.parentElement.classList.contains('error')) {
            emailField.nextElementSibling.innerText = "Por favor ingresa un correo válido";
        }

        // Phone specific validation
        const phoneField = document.getElementById('phone');
        const phoneRegex = /^[0-9\-\+\s]{7,15}$/;
        if (phoneField.value && !phoneRegex.test(phoneField.value.trim())) {
            phoneField.parentElement.classList.add('error');
            phoneField.nextElementSibling.innerText = "Por favor ingresa un número de teléfono válido";
            isValid = false;
        }

        if (isValid) {
            // Simulate button loading state
            ctaButton.innerHTML = "Guardando Datos...";
            ctaButton.style.opacity = "0.8";
            ctaButton.style.cursor = "not-allowed";

            // Gather form data
            const formData = {
                fullName: form.fullName.value.trim(),
                email: emailField.value.trim(),
                phone: phoneField.value.trim(),
                grade: form.grade.value
            };

            // Call to local backend / endpoint
            fetch('http://localhost:3000/api/registrar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
                .then(response => {
                    if (!response.ok) throw new Error('Error al registrar');
                    return response.json();
                })
                .then(data => {
                    // Hide all form groups and button
                    form.querySelectorAll('.form-group, .cta-button').forEach(el => {
                        el.style.display = 'none';
                    });

                    // Show success block
                    successMessage.classList.remove('hidden');

                    // Reset form
                    form.reset();
                })
                .catch(error => {
                    console.error(error);
                    ctaButton.innerHTML = "Intentar de nuevo";
                    ctaButton.style.opacity = "1";
                    ctaButton.style.cursor = "pointer";
                    alert("Hubo un error al guardar tu registro. Por favor verifica que el servidor local esté activo.");
                });
        }
    });

    // Remove error on input change
    form.querySelectorAll('input, select').forEach(field => {
        field.addEventListener('input', () => {
            field.parentElement.classList.remove('error');
        });
    });
});
