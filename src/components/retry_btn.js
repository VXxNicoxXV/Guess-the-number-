export function RetryButton(){
    const retry_btn = document.createElement("button")
    retry_btn.id = "retrybtn";
    retry_btn.textContent = "Riprova!";
    retry_btn.className = "border rounded-2xl text-xl italic font-bold bg-red-300 cursor-pointer px-10 py-2 transform hover:scale-110 ease-in duration-60 hover:bg-red-400";

    return retry_btn;
}