const chat = document.getElementById("chat");
const input = document.getElementById("message");

let step = 0;
let height = 0;
let weight = 0;

botMessage("👋 Hello!");
botMessage("I am your BMI Assistant.");
botMessage("What is your height in cm?");

function botMessage(text){

    chat.innerHTML += `
        <div class="bot">${text}</div>
    `;

    chat.scrollTop = chat.scrollHeight;

}

function userMessage(text){

    chat.innerHTML += `
        <div class="user">${text}</div>
    `;

    chat.scrollTop = chat.scrollHeight;

}

function sendMessage(){

    let msg = input.value.trim();

    if(msg=="") return;

    userMessage(msg);

    if(step===0){

        height = Number(msg);

        if(isNaN(height) || height<=0){

            botMessage("❌ Please enter a valid height.");

        }else{

            botMessage("Great 👍");
            botMessage("Now enter your weight (kg).");
            step=1;

        }

    }

    else if(step===1){

        weight = Number(msg);

        if(isNaN(weight) || weight<=0){

            botMessage("❌ Please enter a valid weight.");

        }else{

            let h = height/100;

            let bmi = weight/(h*h);

            let category="";

            if(bmi<18.5)
                category="Underweight 😔";
            else if(bmi<25)
                category="Normal ✅";
            else if(bmi<30)
                category="Overweight ⚠";
            else
                category="Obese ❌";

            botMessage("🧮 Your BMI is <b>"+bmi.toFixed(2)+"</b>");

            botMessage("📋 Category: <b>"+category+"</b>");

            botMessage("Type <b>restart</b> to calculate again.");

            step=2;

        }

    }

    else{

        if(msg.toLowerCase()=="restart"){

            step=0;
            botMessage("Let's calculate again.");
            botMessage("Enter your height (cm).");

        }else{

            botMessage("Type <b>restart</b> to calculate again.");

        }

    }

    input.value="";

}

input.addEventListener("keypress",function(e){

    if(e.key==="Enter")
        sendMessage();

});
function callDoctor(){

    alert("📞 Doctor is busy now.\nPlease try again later.");

}

function videoCall(){

    alert("📹 Video consultation is unavailable right now.");

}