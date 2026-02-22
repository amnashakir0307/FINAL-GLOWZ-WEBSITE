 // --- HERO SLIDER LOGIC ---
let slideIndex = 0;
function showSlides() {
    let i;
    let slider = document.getElementById("slider");
    if (!slider) return; // Agar slider element na mile to error na aaye

    let slides = slider.getElementsByTagName("img");
    
    // Sab images ko hide karein
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}    
    
    // Sirf current image ko dikhayein
    slides[slideIndex-1].style.display = "block";  
    
    setTimeout(showSlides, 3000); // Har 3 seconds baad image change hogi
}

// Slider ko start karein
showSlides();
//  loading..............................
    // --- LOADER JAVASCRIPT ---
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.classList.add('loaded');
        },3000); // 4 Seconds Loading Time
    });
 
//  .......................loading.......
// --- 1. CONFIGURATION (Data Ek hi jagah rakhein) ---
let currentCity = "";
const cityData = {
    Karachi: ["PECHS", "DHA Phase 6", "Gulshan", "Clifton", "North Nazimabad"],
    Lahore: ["Gulberg III", "DHA Phase 5", "Johar Town", "Bahria Town"]
};

// --- 2. LOADER & POPUP INITIALIZATION ---
window.addEventListener('load', () => {
    setTimeout(() => {
        // Loader hide karein
        document.body.classList.add('loaded'); 
        
        // Loader ke foran baad Branch Popup dikhayen
        const overlay = document.getElementById('branch-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
        }
    }, 2000); // 3 Seconds Loader time
});

// --- 3. CITY SELECTION LOGIC ---
function selectGlowCity(city) {
    currentCity = city;
    
    // Buttons ki active class reset karein
    const khiBtn = document.getElementById('khiBtn');
    const lhrBtn = document.getElementById('lhrBtn');
    
    if(khiBtn) khiBtn.classList.remove('is-active');
    if(lhrBtn) lhrBtn.classList.remove('is-active');
    
    // Clicked city ko highlight karein
    const activeBtn = city === 'Karachi' ? khiBtn : lhrBtn;
    if(activeBtn) activeBtn.classList.add('is-active');

    // Dropdown (Select) menu update karein
    const select = document.getElementById('gxAreaSelect');
    if(select) {
        select.disabled = false;
        select.innerHTML = `<option value="">Choose your nearest branch...</option>`;
        
        cityData[city].forEach(area => {
            const opt = document.createElement('option');
            opt.value = area;
            opt.innerHTML = area;
            select.appendChild(opt);
        });
    }
}

// --- 4. FINISH SELECTION WITH SWEETALERT ---
function finishSelection() {
    const areaSelect = document.getElementById('gxAreaSelect');
    const area = areaSelect ? areaSelect.value : "";

    if(!currentCity || !area) {
        // Error SweetAlert
        Swal.fire({
            title: 'Selection Required',
            text: 'Please pick a city and your preferred branch to continue.',
            icon: 'warning',
            background: '#1a1a1a',
            color: '#fff',
            confirmButtonColor: '#c5a059',
            iconColor: '#c5a059'
        });
        return;
    }

    // Success SweetAlert
    Swal.fire({
        title: 'Welcome to GlowX!',
        text: `Loading our ${area} studio experience...`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        background: '#1a1a1a',
        color: '#fff',
        iconColor: '#c5a059'
    });

    // Popup chupao aur main site dikhao
    setTimeout(() => {
        const overlay = document.getElementById('branch-overlay');
        const mainWrapper = document.getElementById('main-site-wrapper');
        
        if(overlay) overlay.style.opacity = '0';
        
        setTimeout(() => {
            if(overlay) overlay.style.display = 'none';
            if(mainWrapper) mainWrapper.style.display = 'block';
            window.scrollTo(0,0);
            
            // Selection save karein taake baad mein kaam aaye
            localStorage.setItem('selectedBranch', `${currentCity} - ${area}`);
        }, 500);
    }, 100);
}

// --- 5. FAQ ACCORDION LOGIC ---
document.querySelectorAll(".gx-accordion-header").forEach(button => {
    button.addEventListener("click", () => {
        const currentItem = button.parentElement;
        const content = currentItem.querySelector(".gx-accordion-content");
        const isActive = currentItem.classList.contains("is-active");

        // Baqi sab band karein
        document.querySelectorAll(".gx-accordion-item").forEach(item => {
            item.classList.remove("is-active");
            const itemContent = item.querySelector(".gx-accordion-content");
            if(itemContent) itemContent.style.maxHeight = null;
            
            const icon = item.querySelector(".gx-accordion-icon");
            if(icon) {
                icon.textContent = "+";
                icon.style.transform = "rotate(0deg)";
            }
        });

        // Current item kholiye agar wo pehle se active nahi thi
        if (!isActive) {
            currentItem.classList.add("is-active");
            content.style.maxHeight = content.scrollHeight + "px";
            const currentIcon = button.querySelector(".gx-accordion-icon");
            if(currentIcon) {
                currentIcon.style.transform = "rotate(45deg)";
            }
        }
    });
});
// ..........................BRANCH EnD...........
 
 document.querySelectorAll(".gx-accordion-header").forEach(button => {
            button.addEventListener("click", () => {
                const currentItem = button.parentElement;
                const content = currentItem.querySelector(".gx-accordion-content");
                const isActive = currentItem.classList.contains("is-active");

                // Close all other items
                document.querySelectorAll(".gx-accordion-item").forEach(item => {
                    item.classList.remove("is-active");
                    item.querySelector(".gx-accordion-content").style.maxHeight = null;
                    item.querySelector(".gx-accordion-icon").textContent = "+";
                    item.querySelector(".gx-accordion-icon").style.transform = "rotate(0deg)";
                });

                // Toggle current item
                if (!isActive) {
                    currentItem.classList.add("is-active");
                    // Dynamic height calculation
                    content.style.maxHeight = content.scrollHeight + "px";
                    button.querySelector(".gx-accordion-icon").textContent = "+";
                    button.querySelector(".gx-accordion-icon").style.transform = "rotate(45deg)";
                }
            });
        });




        // .....................faq end..............

// ai chat bot.................................
const botBox = document.getElementById("chatbot");
const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");
const chatbotBtn = document.getElementById("chatbot-btn");

// Toggle Chat
chatbotBtn.onclick = toggleChat;
function toggleChat() {
    botBox.style.display = botBox.style.display === 'flex' ? 'none' : 'flex';
}

// Quick Replies
function quick(text) {
    userInput.value = text;
    send();
}

// Handle Enter Key
function handleKey(e) {
    if (e.key === "Enter") send();
}

// Send Message
function send() {
    let msg = userInput.value.trim();
    if (!msg) return;

    // User Message UI
    addMessage(msg, 'user');
    userInput.value = "";

    // Show Typing
    const typingDiv = document.createElement("div");
    typingDiv.className = "typing";
    typingDiv.innerText = "Assistant is typing...";
    chatBody.prepend(typingDiv);

    // Bot Reply Logic
    setTimeout(() => {
        typingDiv.remove();
        processReply(msg.toLowerCase());
    }, 800);
}

function processReply(msg) {
    const replies = [
        {keywords: ["hi", "hello", "assalam"], reply: "Hello! Welcome to Glowx Salon ✨ How can I assist you?"},
        {keywords: ["service"], reply: "💇 **Services:**<br>• Hair Styling<br>• Luxury Facials<br>• Bridal Makeup<br>• Hair Spa"},
        {keywords: ["price", "rate"], reply: "💰 **Prices:**<br>• Haircut: PKR 1,500<br>• Facial: PKR 2,500<br>• Bridal: PKR 25,000+"},
        {keywords: ["branch", "location"], reply: "📍 **Branches:** Karachi (Nazimabad, Bahadurabad) & Lahore."},
        {keywords: ["contact", "whatsapp"], reply: "📞 **Contact:**<br>WhatsApp: +92 300 1234567"},
        {keywords: ["book", "appointment"], reply: "📅 You can book via our website's booking section or call us directly!"}
    ];

    let found = false;
    for (let r of replies) {
        if (r.keywords.some(k => msg.includes(k))) {
            addMessage(r.reply, 'bot');
            found = true;
            break;
        }
    }

    if (!found) {
        addMessage("I'm sorry, I didn't catch that. You can ask about our services, prices, or branches.", 'bot');
    }
}

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `msg ${sender}`;
    msgDiv.innerHTML = `
        ${text}
        <div class="msg-options">
            <button onclick="copyMsg(this)">📋 Copy</button>
            <button onclick="replyMsg(this)">↩️ Reply</button>
        </div>
    `;
    chatBody.prepend(msgDiv);
    chatBody.scrollTop = 0;
}

// Utility Functions
function copyMsg(btn) {
    const text = btn.closest(".msg").innerText.replace("📋 Copy\n↩️ Reply", "");
    navigator.clipboard.writeText(text);
    alert("Copied!");
}

function replyMsg(btn) {
    const text = btn.closest(".msg").innerText.replace("📋 Copy\n↩️ Reply", "");
    userInput.value = "Replying to: " + text.substring(0, 20) + "... ";
    userInput.focus();
}




// ,,,,,,,,,,,,,,,,,,,,,,boookng 
// --- 1. CONFIGURATION ---
const SUPA_URL = 'https://gshfphlirunwzghugpyh.supabase.co'; 
const SUPA_KEY = 'sb_publishable_JJUoQ771Sy0KJgdUOnFD_g_VIkpeB5X'; 

let _client;
if (typeof supabase !== 'undefined') {
    _client = supabase.createClient(SUPA_URL, SUPA_KEY);
} else {
    console.error("Supabase library not found. Please add the CDN script in HTML head.");
}

// --- 2. INITIALIZATION ON DOM LOAD ---
document.addEventListener('DOMContentLoaded', () => {
    
    // --- TIME SLOTS LOGIC (CLICK FIX) ---
    const chips = document.querySelectorAll('.gx-time-chip');
    const timeInput = document.getElementById('selectedTime');

    chips.forEach(chip => {
        // Force pointer events taake click lazmi kaam kare
        chip.style.cursor = 'pointer';
        chip.style.pointerEvents = 'auto';

        chip.addEventListener('click', function() {
            // Purana selection khatam karein
            chips.forEach(c => c.classList.remove('is-active'));
            
            // Current chip ko highlight karein
            this.classList.add('is-active');
            
            // Hidden input mein time save karein
            timeInput.value = this.innerText;
            console.log("Time Selected:", timeInput.value);
        });
    });

    // --- FORM SUBMISSION ---
    const form = document.getElementById('reservationForm');
    const btn = document.getElementById('submitBtn');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Check if time is selected
            if (!timeInput.value) {
                Swal.fire({ 
                    title: 'Select Time', 
                    text: 'Please pick a luxury time slot.', 
                    icon: 'warning', 
                    background: '#111', 
                    color: '#fff', 
                    confirmButtonColor: '#b8926a' 
                });
                return;
            }

            const bookingData = {
                customer_name: document.getElementById('custName').value,
                phone: document.getElementById('custPhone').value,
                service_name: document.getElementById('custService').value,
                booking_date: document.getElementById('bookingDate').value,
                booking_time: timeInput.value,
                status: 'Pending'
            };

            // UI Feedback
            btn.innerText = "Processing...";
            btn.disabled = true;

            try {
                if (!_client) throw new Error("Supabase connection failed.");

                const { data, error } = await _client
                    .from('bookings')
                    .insert([bookingData]);

                if (error) throw error;

                // Success Message
                Swal.fire({
                    title: 'Reservation Confirmed',
                    text: 'Your luxury session has been scheduled.',
                    icon: 'success',
                    background: '#111',
                    color: '#fff',
                    confirmButtonColor: '#b8926a'
                }).then(() => {
                    form.reset();
                    chips.forEach(c => c.classList.remove('is-active'));
                    timeInput.value = "";
                });

            } catch (err) {
                Swal.fire({ 
                    title: 'Error', 
                    text: 'Connection failed. Check your internet or Supabase table.', 
                    icon: 'error', 
                    background: '#111', 
                    color: '#fff' 
                });
                console.error("Supabase Error:", err.message);
            } finally {
                btn.innerText = "Confirm Reservation";
                btn.disabled = false;
            }
        });
    }

    // --- DATE RESTRICTION (NO PAST DATES) ---
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});
// end

// hero pagesyat............................
    // Login aur Logout ko control karne wala function
    function manageAuth() {
        const authContainer = document.getElementById('navAuth');
        const user = JSON.parse(localStorage.getItem('userAccount'));

        if (user && user.isLoggedIn) {
            // Agar login hai
            authContainer.innerHTML = `
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span class="user-name">Hi, ${user.name}</span>
                    <button onclick="logoutUser()" class="logout-btn">Logout</button>
                </div>`;
        } else {
            // Agar login NAHI hai to wapis buttons dikhao
            authContainer.innerHTML = `
                <a href="sigup.html" class="login-link">SIGNUP</a>
                <a href="Booking-now(services).html" class="signup-btn">BOOKING NOW</a>`;
        }
    }

    function logoutUser() {
        localStorage.removeItem('userAccount');
        alert("Aap logout ho chuke hain.");
        window.location.reload();
    }

    // Slider chalane wala function
   
    let slideIndex = 0;
function showSlides() {
    let slides = document.querySelectorAll("#slider img");
    if (slides.length === 0) return; // Agar image nahi hai to function ruk jaye

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }    
    
    if(slides[slideIndex - 1]) { // Check karein ke element exist karta hai
        slides[slideIndex - 1].style.display = "block";  
    }
    setTimeout(showSlides, 3000); 
}
// hero pageend ......................
document.querySelectorAll(".gx-accordion-header").forEach(button => {
            button.addEventListener("click", () => {
                const currentItem = button.parentElement;
                const content = currentItem.querySelector(".gx-accordion-content");
                const isActive = currentItem.classList.contains("is-active");

                // Close all other items
                document.querySelectorAll(".gx-accordion-item").forEach(item => {
                    item.classList.remove("is-active");
                    item.querySelector(".gx-accordion-content").style.maxHeight = null;
                    item.querySelector(".gx-accordion-icon").textContent = "+";
                    item.querySelector(".gx-accordion-icon").style.transform = "rotate(0deg)";
                });

                // Toggle current item
                if (!isActive) {
                    currentItem.classList.add("is-active");
                    // Dynamic height calculation
                    content.style.maxHeight = content.scrollHeight + "px";
                    button.querySelector(".gx-accordion-icon").textContent = "+";
                    button.querySelector(".gx-accordion-icon").style.transform = "rotate(45deg)";
                }
            });
        });
        