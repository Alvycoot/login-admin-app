const clienteSupabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
console.log("Cliente de Supabase creado");

const formulario = document.getElementById("form-login");
const campoEmail = document.getElementById("email");
const campoPassword = document.getElementById("password");
const mensaje = document.getElementById("mensaje");

// Si ya hay una sesión abierta, no tiene sentido volver a pedir la contraseña.
async function comprobarSesion() {
    const { data } = await clienteSupabase.auth.getSession();
    if (data.session) {
        window.location.replace("activos.html");
    }
}

formulario.addEventListener("submit", async function (evento){
    evento.preventDefault();
    const email = campoEmail.value;
    const password = campoPassword.value;

    const {data, error} = await clienteSupabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        console.log("Error al iniciar sesión:", error.message);
        // La primera vez el mensaje estaba vacío y no ocupaba sitio: se abre su hueco poco a poco para que el formulario,
        // centrado en el marco, no salte. En los siguientes intentos el hueco ya existe y solo entra el texto.
        const animacion = mensaje.textContent === "" ? "mensaje-abre" : "mensaje-entra";
        mensaje.textContent = "Correo o contraseña incorrectos.";
        // El mensaje entra con animación en cada intento fallido, también en el segundo (el texto es el mismo)
        mensaje.className = "mensaje-error";
        void mensaje.offsetWidth;   // obliga al navegador a "olvidar" la animación anterior antes de repetirla
        mensaje.className = "mensaje-error " + animacion;
    } else {
        console.log("Sesión iniciada como:", data.user.email);
        window.location.replace("activos.html");
    }
});

comprobarSesion();