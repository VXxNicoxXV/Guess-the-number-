export function Footer(){
    const footer = document.createElement("div");
    footer.className = "flex justify-center bg-gradient-to-br from-rose-300/60 to-pink-100 py-20 w-full"
    const h1 = document.createElement("h1");
    h1.textContent = `Guess the number!, © 2026 All rights reserved.`;
    h1.className = "font-bold";

    footer.append(h1)

    return footer;
}