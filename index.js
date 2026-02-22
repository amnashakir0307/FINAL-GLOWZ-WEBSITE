     window.addEventListener('load', () => {
            setTimeout(() => {
                document.body.classList.add('loaded');
            }, 2500); // 2.5 seconds delay
        });
 
 
 
 const slides = document.querySelectorAll('.slide');
        let currentIdx = 0;

        function updateSlider() {
            slides[currentIdx].classList.remove('active');
            currentIdx = (currentIdx + 1) % slides.length;
            slides[currentIdx].classList.add('active');
        }

        // 5 seconds mein image change hogi
        setInterval(updateSlider, 5000);


const bot = document.getElementById("chatbot");
const body = document.getElementById("chatBody");
const input = document.getElementById("userInput");

document.getElementById("chatbot-btn").onclick = toggleChat;
function toggleChat(){ bot.style.display = bot.style.display==='flex'?'none':'flex'; }

function quick(text){ input.value=text; send(); }

function send(){
  let msg=input.value.trim(); if(!msg) return;

  body.insertAdjacentHTML('afterbegin', `<div class="msg user">${msg}
    <div class="msg-options">
      <button onclick="editMsg(this)">✏️ Edit</button>
      <button onclick="deleteMsg(this,true)">🗑️ Delete</button> <!-- user-only delete -->
      <button onclick="copyMsg(this)">📋 Copy</button>
      <button onclick="replyMsg(this)">↩️ Reply</button>
    </div>
  </div>`);

  input.value="";
  typing();
  setTimeout(()=>reply(msg.toLowerCase()),700);
}

function typing(){
  body.insertAdjacentHTML('afterbegin', `<div class="typing">Assistant is typing...</div>`);
}

function reply(msg){
  document.querySelector(".typing")?.remove();

  const replies=[
    {keywords:["hi","hello","assalam"], reply:"Hello! Welcome to Glowx Salon ✨ How can I assist you today?"},
    {keywords:["service"], reply:"💇 Services Offered:<br>• Hair Styling & Color<br>• Facials & Skin Care<br>• Makeup & Bridal Packages<br>• Hair Spa & Treatments"},
    {keywords:["price","rate"], reply:"💰 Prices:<br>• Haircut: PKR 1,500<br>• Facial: PKR 2,000<br>• Makeup: PKR 4,000<br>• Bridal: PKR 25,000"},
    {keywords:["time","current time","kya waqt hai"], reply:`🕒 Current Time: ${new Date().toLocaleTimeString()}`}, // time reply
    {keywords:["bridal","wedding"], reply:"👰 Bridal Services:<br>Luxury Bridal Makeup<br>Hair Styling & Trial<br>Advance booking recommended"},
    {keywords:["book","appointment"], reply:"📅 Book Your Appointment:<br><a href='https://yourwebsite.com/book' target='_blank' style='color:#c9a24d;'>Click here to Book</a>"},
    {keywords:["branch","location","address"], reply:"📍 Glowx Salon Branches:<br>Karachi – Nazimabad, Bahadurabad, Lyari<br>Lahore<br>Nazeerabad"},
    {keywords:["offers","discount"], reply:"🎁 Current Offers:<br>• Weekdays Facial 10% OFF<br>• Bridal Deals<br>• Seasonal Discounts"},
    {keywords:["contact","whatsapp","phone"], reply:"📞 Contact Us:<br>WhatsApp: <a href='https://wa.me/923001234567' target='_blank' style='color:#c9a24d;'>+92 300 1234567</a><br>Phone support available"}
  ];

  let found=false;
  for(let r of replies){
    for(let k of r.keywords){
      if(msg.includes(k)){ addBotMessage(r.reply); found=true; break; }
    }
    if(found) break;
  }
  if(!found) addBotMessage("Sorry, I could not understand. You can ask about services, price, booking, branches, offers, or contact.");
}

function addBotMessage(text){
  body.insertAdjacentHTML('afterbegin', `<div class="msg bot">${text}
    <div class="msg-options">
      <button onclick="editMsg(this)">✏️ Edit</button>
      <button onclick="copyMsg(this)">📋 Copy</button>
      <button onclick="replyMsg(this)">↩️ Reply</button>
    </div>
  </div>`);
  body.scrollTo({top:0, behavior:"smooth"});
}

// Edit / Delete / Copy / Reply
function deleteMsg(btn,isUser=false){
  if(isUser){ btn.closest(".msg").remove(); }
  else{ alert("Bot message cannot be deleted"); }
}

function editMsg(btn){
  let msgDiv=btn.closest(".msg");
  let txt=msgDiv.firstChild.textContent;
  let n=prompt("Edit your message:",txt);
  if(n!==null && n.trim()!==""){ msgDiv.firstChild.textContent=n; }
}

function copyMsg(btn){
  navigator.clipboard.writeText(btn.closest(".msg").firstChild.textContent);
  alert("Message copied!");
}

function replyMsg(btn){
  let msgText=btn.closest(".msg").firstChild.textContent;
  input.value=msgText; input.focus();
}



            document.querySelectorAll(".faq-item button").forEach(btn => {
      btn.addEventListener("click", () => {
        const ans = btn.nextElementSibling;
        const icon = btn.querySelector("span");
        ans.style.display = ans.style.display === "block" ? "none" : "block";
        icon.textContent = icon.textContent === "+" ? "−" : "+";
      });
    });

    