// Sabse pehle library import karein
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://hdubheficnczadkiggoa.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhkdWJoZWZpY25jemFka2lnZ29hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0MzUxNjQsImV4cCI6MjA4MDAxMTE2NH0.0WvZeIdVpkU6YM2SofO1RIrvOks21PgwdJ_MsNp7Fuk' 

const supabase = createClient(supabaseUrl, supabaseKey)

// Elements ko select karna
const signupForm = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const termsCheckbox = document.getElementById("terms");

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const termsAccepted = termsCheckbox.checked;

    // --- Validation ---
    if (!email || !username || !password) {
        Swal.fire('Error', 'Please fill all fields!', 'error');
        return;
    }

    if (!termsAccepted) {
        Swal.fire('Error', 'Please accept the Terms & Privacy Policy!', 'error');
        return;
    }

    if (password.length < 6) {
        Swal.fire('Error', 'Password should be at least 6 characters!', 'error');
        return;
    }

    try {
        // --- 1. Supabase Auth mein User Create karna ---
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: { 
                    display_name: username 
                }
            }
        });
// Example code for your Login Page
let userDetails = { name: "Ahmed", isLoggedIn: true };
localStorage.setItem('userAccount', JSON.stringify(userDetails));
        if (authError) throw authError;

        // --- 2. 'profiles' table mein data save karna ---
        if (authData.user) {
            const { error: profileError } = await supabase
                .from('profiles')
                .insert([{
                    id: authData.user.id,
                    full_name: username,
                    email: email
                }]);

            if (profileError) throw profileError;
        }

        // --- Success Message ---
        Swal.fire({
            title: 'Welcome to GlowX!',
            text: 'Account created successfully. Please check your email for verification.',
            icon: 'success',
            confirmButtonColor: '#8a5a44'
        });

    } catch (err) {
        console.error("Signup Error:", err);
        Swal.fire('Error', err.message || 'Something went wrong!', 'error');
    }
});

// Password visibility toggle
const eyeIcon = document.querySelector(".eye");
if (eyeIcon) {
    eyeIcon.addEventListener("click", () => {
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
    });
}