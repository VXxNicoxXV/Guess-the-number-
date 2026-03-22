import { GamePage } from "./pages/gamepage";
import { PageHeader } from "./components/page_header";
import { Footer } from "./components/footer";

const root = document.getElementById("root");
root.className = "flex flex-col  justify-center items-center gap-23 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900";
const page_header = PageHeader();
const page = GamePage();

root.appendChild(page_header);
root.appendChild(page);
root.appendChild(Footer());