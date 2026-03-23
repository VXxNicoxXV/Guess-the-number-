import { GuessButton } from "../components/guess_button";
import { GameHeader } from "../components/header";
import { NumberInput } from "../components/number_input";
import { RetryButton } from "../components/retry_btn";
import { MessageBox } from "../components/message_box";

export function GamePage(){
    const game_page = document.createElement("div");
    game_page.className = "bg-gradient-to-br from-[#ffe4ec] via-[#fff0f5] to-[#ffd9e8] flex flex-col items-center justify-center gap-10 h-110 w-120 border border-violet-400 rounded-2xl p-6 bg-white shadow-[0_8px_25px_rgba(139,92,246,0.25),0_15px_40px_rgba(217,70,239,0.25)] h-180";

    // Componenti
    const header = GameHeader();
    const number_input = NumberInput();
    const guess_btn = GuessButton();
    const retry_btn = RetryButton();
    const message = MessageBox();

    // Append iniziali
    game_page.appendChild(header);
    game_page.append(message);
    game_page.appendChild(number_input);
    game_page.appendChild(guess_btn);
    retry_btn.style.display = "none";
    game_page.appendChild(retry_btn)

    // Flusso di gioco
    let secret_number = Math.floor(Math.random() * 100) + 1;
    let attemps = 10;

    // Con questa funzione il gioco ricomincerà dal fresco!
    function restart(){
        secret_number = Math.floor(Math.random() * 100) + 1;
        number_input.disabled = false;
        guess_btn.disabled = false;
        retry_btn.style.display = "none";
        number_input.value = "";
        message.textContent = "Inserisci un numero da 1 a 100!";
        attemps = 10;
        guess_btn.className = "border rounded-2xl text-xl italic font-bold bg-green-300 cursor-pointer px-10 py-2 transform hover:scale-110 ease-in duration-60 hover:bg-green-400";
    }
    console.log(secret_number);
    console.log(attemps);
    guess_btn.addEventListener("click", () => {
        const guess = Number(number_input.value);
        number_input.value = "";
        console.log(secret_number); //log
        console.log(attemps); // log

        if (attemps === 1){
            message.textContent = "Hai perso!"
            number_input.disabled = true;
            guess_btn.disabled = true;
            retry_btn.style.display = "inline-block";
            guess_btn.className = "border rounded-2xl text-xl italic font-bold bg-gray-300 cursor-pointer px-10 py-2";
        }
        if (!guess || guess < 1 || guess > 100){
            message.textContent = "Devi inserire un numero da 1 a 100";
            return
        }else if (guess >= (secret_number - 3) && guess <= (secret_number + 3)) {
            message.textContent = "Ci sei molto vicino!";
        }else if (guess > secret_number){
            message.textContent = "Il numero è troppo grande!";
        }else if (guess < secret_number){
            message.textContent = "Il numero è troppo piccolo!";
        }
        if (guess === secret_number){
            message.textContent = "Hai indovinato!";
            number_input.disabled = true;
            guess_btn.disabled = true;
            guess_btn.className = "border rounded-2xl text-xl italic font-bold bg-gray-300 cursor-pointer px-10 py-2";
            retry_btn.style.display = "inline-block";
        }

        attemps--;
    })

    retry_btn.addEventListener("click", () =>{
        restart();
    })


    return game_page;
}