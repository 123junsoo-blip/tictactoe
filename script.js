const start = document.querySelector(".start .s1")
const reset = document.querySelector(".start .s2")
const cell = document.querySelectorAll(".cell");
const winner_ai = document.querySelector(".winner .AI");
const winner_pl = document.querySelector(".winner .pl");
const winner_dw = document.querySelector(".winner .dw")

Game();
reset.addEventListener("click",re1)

function Game(){
  start.addEventListener("click",tile)
}

let running = "computer";

function tile(){
  if (running != "computer") return;
  running = "human";
  let rand1 = Math.floor(Math.random()*9);
  if (cell[rand1].textContent === "") {
    cell[rand1].textContent = "X";
    myturn();
    return;
  } else {
    tile();
    }
}



function myturn(){
  if (running !== "human") return;
  cell.forEach(cell=>{
  cell.addEventListener("click",()=>{
    if (cell.textContent === "") {
        setTimeout(function() {cell.textContent = "O"; check();},160);
        running = "ai";     
        setTimeout(function() {ai();},380);
        return;
      }
    })
  })
}


function ai(){
  if (running !== "ai") return;
  let rand2 = Math.floor(Math.random()*9);
  if (cell[rand2].textContent === "") {
    cell[rand2].textContent = "X";
    check();
    myturn();
    running = "human";
    return;
  } else {
    ai();
  }
} 

function re1() {
  cell.forEach(cell =>cell.textContent="");
  winner_ai.style.visibility = "hidden";
  winner_pl.style.visibility = "hidden";
  winner_dw.style.visibility = "hidden";
  running = "computer";
}




function check() {
  if (cell[0].textContent === "X" && cell[1].textContent === "X" 
    && cell[2].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } else if (cell[3].textContent ==="X"&&cell[4].textContent==="X"
    && cell[5].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } else if (cell[6].textContent ==="X"&&cell[7].textContent==="X"
    && cell[8].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } else if (cell[0].textContent === "O" && cell[1].textContent === "O" 
    && cell[2].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } else if (cell[3].textContent === "O" && cell[4].textContent === "O" 
    && cell[5].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } else if (cell[6].textContent === "O" && cell[7].textContent === "O" 
    && cell[8].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } 


  else if (cell[0].textContent === "O" && cell[3].textContent === "O" 
    && cell[6].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } else if (cell[1].textContent === "O" && cell[4].textContent === "O" 
    && cell[7].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } else if (cell[2].textContent === "O" && cell[5].textContent === "O" 
    && cell[8].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } 

  else if (cell[0].textContent === "X" && cell[3].textContent === "X" 
    && cell[6].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } else if (cell[1].textContent === "X" && cell[4].textContent === "X" 
    && cell[7].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } else if (cell[2].textContent === "X" && cell[5].textContent === "X" 
    && cell[8].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } 



  else if (cell[0].textContent === "X" && cell[4].textContent === "X" 
    && cell[8].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } else if (cell[2].textContent === "X" && cell[4].textContent === "X" 
    && cell[6].textContent === "X" 
  ) {
    winner_ai.style.visibility = "visible";
    running = "end";
  } 


  else if (cell[0].textContent === "O" && cell[4].textContent === "O" 
    && cell[8].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } else if (cell[2].textContent === "O" && cell[4].textContent === "O" 
    && cell[6].textContent === "O" 
  ) {
    winner_pl.style.visibility = "visible";
    running = "end";
  } 

  else if (cell[0].textContent !== "" && cell[1].textContent !== ""
    && cell[2].textContent !== "" && cell[3].textContent !== "" 
    && cell[4].textContent !== "" && cell[5].textContent !== "" 
    && cell[6].textContent !== "" && cell[7].textContent !== ""  
    && cell[8].textContent !== "" && running !== "end" 
   ) {
    winner_dw.style.visibility = "visible";
    running = "draw";
   }
}

