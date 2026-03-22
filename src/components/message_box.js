export function MessageBox(){
    const message_box = document.createElement("h1");
    message_box.className = "font-bold italic"
    message_box.textContent = "Inserisci un numero da 1 a 100!";

    return message_box
}