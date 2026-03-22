export function NumberInput(){
    const game_input_box = document.createElement("input");
    game_input_box.type = "string";
    game_input_box.placeholder = "Inserisci un numero!";
    game_input_box.id = "player_input";
    game_input_box.className = "border p-2 rounded-xl w-80 italic text-center";
    
    return game_input_box;
}