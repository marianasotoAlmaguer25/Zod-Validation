
const form = document.getElementById('registerForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');
const successMsg = document.getElementById('successMessage');


const userSchema = z.object({
    name: z
        .string()
        .min(3, { message: 'El nombre debe tener al menos 3 caracteres.' })
        .max(50, { message: 'El nombre no puede exceder los 50 caracteres.' })
        .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, {
            message: 'El nombre solo puede contener letras y espacios.',
        }),

    email: z
        .string()
        .email({ message: 'Ingresa un correo electrónico válido.' }),

    password: z
        .string()
        .min(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
        .max(20, { message: 'La contraseña no puede exceder los 20 caracteres.' }),

    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden.',
    path: ['confirmPassword'], // El error se asocia al campo confirmPassword
});


function showZodErrors(errors) {
   
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    confirmError.textContent = '';
    nameInput.classList.remove('error', 'success');
    emailInput.classList.remove('error', 'success');
    passwordInput.classList.remove('error', 'success');
    confirmInput.classList.remove('error', 'success');
    errors.forEach((err) => {
        const path = err.path[0]; 
        const message = err.message;

        switch (path) {
            case 'name':
                nameError.textContent = message;
                nameInput.classList.add('error');
                break;
            case 'email':
                emailError.textContent = message;
                emailInput.classList.add('error');
                break;
            case 'password':
                passwordError.textContent = message;
                passwordInput.classList.add('error');
                break;
            case 'confirmPassword':
                confirmError.textContent = message;
                confirmInput.classList.add('error');
                break;
            default:
                break;
        }
    });
}


function clearFieldError(field, errorElement) {
    field.classList.remove('error');
    errorElement.textContent = '';
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

  
    successMsg.style.display = 'none';

    
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value.trim(),
        confirmPassword: confirmInput.value.trim(),
    };


    const result = userSchema.safeParse(formData);

    if (!result.success) {
        showZodErrors(result.error.issues);
        console.log('❌ Errores de validación:', result.error.issues);
        return;
    }

  
    console.log('✅ Datos válidos:', result.data);

    successMsg.style.display = 'block';

    form.reset();
    document.querySelectorAll('input').forEach((input) => {
        input.classList.remove('error', 'success');
    });
    document.querySelectorAll('.error-message').forEach((el) => (el.textContent = ''));
});



nameInput.addEventListener('input', () => {
    const result = userSchema.shape.name.safeParse(nameInput.value.trim());
    if (!result.success) {
        nameError.textContent = result.error.issues[0].message;
        nameInput.classList.add('error');
        nameInput.classList.remove('success');
    } else {
        nameError.textContent = '';
        nameInput.classList.remove('error');
        nameInput.classList.add('success');
    }
});

emailInput.addEventListener('input', () => {
    const result = userSchema.shape.email.safeParse(emailInput.value.trim());
    if (!result.success) {
        emailError.textContent = result.error.issues[0].message;
        emailInput.classList.add('error');
        emailInput.classList.remove('success');
    } else {
        emailError.textContent = '';
        emailInput.classList.remove('error');
        emailInput.classList.add('success');
    }
});

passwordInput.addEventListener('input', () => {
    const result = userSchema.shape.password.safeParse(passwordInput.value);
    if (!result.success) {
        passwordError.textContent = result.error.issues[0].message;
        passwordInput.classList.add('error');
        passwordInput.classList.remove('success');
    } else {
        passwordError.textContent = '';
        passwordInput.classList.remove('error');
        passwordInput.classList.add('success');
    }
    
    if (confirmInput.value.length > 0) {
        validateConfirmPassword();
    }
});

confirmInput.addEventListener('input', validateConfirmPassword);

function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirm = confirmInput.value.trim();

    if (confirm.length === 0) {
        confirmError.textContent = '';
        confirmInput.classList.remove('error', 'success');
        return;
    }

    if (password !== confirm) {
        confirmError.textContent = 'Las contraseñas no coinciden.';
        confirmInput.classList.add('error');
        confirmInput.classList.remove('success');
    } else {
        confirmError.textContent = '';
        confirmInput.classList.remove('error');
        confirmInput.classList.add('success');
    }
}