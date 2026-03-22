export function GameHeader(){
    const header = document.createElement("div");
    const h1 = document.createElement("h1");
    h1.textContent = "Guess The Number";
    h1.className = "text-4xl font-bold italic";
    header.append(h1);

    return header;
}