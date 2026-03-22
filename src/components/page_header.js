
export function PageHeader(){
    const page_header = document.createElement("div");
    const h1 = document.createElement("h1");
    h1.textContent = "𝓖𝓾𝓮𝓼𝓼 𝓽𝓱𝓮 𝓷𝓾𝓶𝓫𝓮𝓻!";
    h1.className = "text-4xl"
    page_header.className = "flex flex-row justify-center items-center bg-gradient-to-br from-rose-300/60 to-pink-100 py-6 w-full";

    page_header.append(h1);

    return page_header;
}