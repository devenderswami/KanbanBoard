const addBtn = document.querySelector(".add-btn");
const modalCont = document.querySelector(".modal-cont");
const mainCont = document.querySelector(".main-cont");
const textArea = document.querySelector(".textArea-cont");
const allPriorityColors = document.querySelectorAll(".priority-color");
const removeBtn = document.querySelector(".remove-btn");
const toolBoxColor = document.querySelectorAll(".color");

let addTaskFlag = false;
let removeTaskFlag = false;
let modalPriorityColor = "black";
const lockClose = "fa-lock";
const lockOpen = "fa-lock-open";
const colors = ["lightpink", "lightblue", "lightgreen", "black"];
const ticketArr = JSON.parse(localStorage.getItem("tickets")) || [];



function init(){
    if(localStorage.getItem("tickets")){
        ticketArr.forEach(function(ticket){
            creatTicket(ticket.ticketColor, ticket.taskContent, ticket.ticketId);
        });
    }
}

init();

function getTicketId(id){

    const ticketIdx = ticketArr.findIndex(function(ticket){
        return ticket.ticketId === id;
    });
    return ticketIdx;
}

toolBoxColor.forEach(function(colorElem){
    colorElem.addEventListener("click",function(e){
        console.log("color clicked", colorElem.classList[0]);
        const selectedColor = colorElem.classList[0];
        const allTickets = document.querySelectorAll(".ticket-cont");
        allTickets.forEach(function(ticket){
            const ticketColorBand = ticket.querySelector(".ticket-color");
            if(ticketColorBand.style.backgroundColor == selectedColor){
                ticket.style.display = "block";
            }else{
                ticket.style.display = "none";
            }
        });

    })

    colorElem.addEventListener("dblclick",function(e){
        const allTickets = document.querySelectorAll(".ticket-cont");
        allTickets.forEach(function(ticket){
            ticket.style.display = "block";
        });
    })

})



function handleColor(ticket){
    const ticketColorBand = ticket.querySelector(".ticket-color");
    const id = ticket.querySelector(".ticket-id").innerText;
    ticketColorBand.addEventListener("click", function(){
        const ticketIdx = getTicketId(id);
        let currentColor = ticketColorBand.style.backgroundColor;
        let currentColorIndex = colors.findIndex(function(color){
            return color === currentColor;
        });
        currentColorIndex++;
        const newTicketColorIndex = currentColorIndex % colors.length;
        ticketColorBand.style.backgroundColor = colors[newTicketColorIndex];
        ticketArr[ticketIdx].ticketColor = colors[newTicketColorIndex];
        updateLocalStorage();
    });  
}


function handleLock(ticket){
    const ticketLockElem = ticket.querySelector(".ticket-lock");
    const ticketLockIcon = ticketLockElem.children[0];
    const taskArea = ticket.querySelector(".task-area");
    const ticketId = ticket.querySelector(".ticket-id").innerText;

    ticketLockIcon.addEventListener("click", function(){
        const ticketIdx = getTicketId(ticketId);
       if(ticketLockIcon.classList.contains(lockClose)){
           ticketLockIcon.classList.remove(lockClose);
           ticketLockIcon.classList.add(lockOpen);
           taskArea.setAttribute("contenteditable", "true");
       }else{
           ticketLockIcon.classList.remove(lockOpen);
           ticketLockIcon.classList.add(lockClose);
           taskArea.setAttribute("contenteditable", "false");
        }
        ticketArr[ticketIdx].taskContent = taskArea.innerText;
        updateLocalStorage()
    });
    
}




addBtn.addEventListener("click", function () {

    addTaskFlag = !addTaskFlag;
    if(addTaskFlag){
        modalCont.style.display = "flex";
    }else{
        modalCont.style.display = "none";
    }
})

removeBtn.addEventListener("click", function () {
    removeTaskFlag = !removeTaskFlag;
    if(removeTaskFlag){
        alert("Delete Button is activated");
        removeBtn.style.color = "red";
    }else{
        removeBtn.style.color = "white";
    }
});



function creatTicket(ticketColor, ticketTask, ticketId){
    const ticketCont = document.createElement("div");
    ticketCont.setAttribute("class","ticket-cont");
    ticketCont.innerHTML = `<div class="ticket-color" style="background-color:${ticketColor}"></div>
            <div class="ticket-id">${ticketId}</div>
            <div class="task-area">${ticketTask}</div>
            <div class="ticket-lock"><i class="fa-solid fa-lock"></i></div>`;
    mainCont.appendChild(ticketCont);
    handleLock(ticketCont);
    handleColor(ticketCont);
}
  

textArea.addEventListener("keydown", function(e) {
    if (e.key === "Shift") {
        const ticketId = Math.random().toString(36).substring(2,8);
        const taskContent = textArea.value.trim();
        if(taskContent.length === 0) return; // prevent empty ticket
        creatTicket(modalPriorityColor, taskContent, ticketId);
        modalCont.style.display = "none";
        textArea.value = "";
        addTaskFlag = false;
        ticketArr.push({ticketId,taskContent,ticketColor:modalPriorityColor});
        localStorage.setItem("tickets", JSON.stringify(ticketArr));
    }
});


// for(let i = 0 ; i < allPriorityColors.length ; i++){
//     allPriorityColors[i].addEventListener("click",function(e){
//         const currentColor = e.currentTarget.classList[1];
       
//     })}

allPriorityColors.forEach(function(colorElem){
        colorElem.addEventListener("click",function(e){
        allPriorityColors.forEach(function(priorityElem){
           priorityElem.classList.remove("active");
    })
        colorElem.classList.add("active");
        modalPriorityColor = colorElem.classList[0];


    })
    
})


function updateLocalStorage(){
    localStorage.setItem("tickets", JSON.stringify(ticketArr));
}


