export function GuessButton(){
    const guess_btn = document.createElement("button")
    guess_btn.id = "guessbtn";
    guess_btn.textContent = "Indovina!";
    guess_btn.className = "border rounded-2xl text-xl italic font-bold bg-green-300 cursor-pointer px-10 py-2 transform hover:scale-110 ease-in duration-60 hover:bg-green-400";

    return guess_btn;
}