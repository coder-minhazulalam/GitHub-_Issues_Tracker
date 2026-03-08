 console.log("Home page Loading...");
// show Modal

 const showModalData = (items) =>
 {
    const modal = document.getElementById("modalCard"); // return object
    modal.showModal();


    document.getElementById("modalTitle").innerText = items.title;
document.getElementById("modalStatus").innerText = items.status;
document.getElementById("modalAuthor").innerText =`Opened by ${ items.author}`;
document.getElementById("modalUpdated").innerText =
    new Date(items.updatedAt).toLocaleDateString();
document.getElementById("modalLabels").innerHTML = getArr(items.labels);
document.getElementById("modalDescription").innerText = items.description;
document.getElementById("modalAuthor_extra").innerText = items.author;
document.getElementById("modalPriority").innerText = items.priority;

 }








//rmv & active btn
const ActiveRemove = (e) =>
{
    console.log(e)
    const buttons = document.querySelectorAll("#ToggleBtn button");

    buttons.forEach((btn) =>
    {
        btn.classList.remove("btn-primary" , "bg-blue-500", "text-[#FFF]");
        btn.classList.add("btn-soft");
    });

    e.currentTarget.classList.remove("btn-soft");
    e.currentTarget.classList.add("bg-blue-500" , "text-[#FFF]");
}


//Spiner on / off

const showSpinner = () => 
{
    document.getElementById("spinner").classList.remove("hidden")
}

const  removeSpinner = () =>
{
        document.getElementById("spinner").classList.add("hidden")

}



//ALL _ LABELS
const getArr = (arr) =>
{
    const synonym = arr.map(i => `<span class="btn btn-soft bg-orange-400/15">${i}</span>`)
    return synonym.join(" ")
}


        const all_Issues = () =>
        {
            fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
            .then((res) => res.json())
            .then((allIssue) => 
            {
                const data = allIssue.data;
                displayAll(data);



                const openIssues = data.filter(i => i.status === "open");
                const closedIssues = data.filter(i => i.status === "closed");

                open(openIssues);
                closed(closedIssues);

            })
 
        }

        const displayAll = (all) =>
        {
            const parentToggle =  document.getElementById("ToggleBtn");
            parentToggle.innerHTML = ""
            // by default show korbe
                    displayIssueAll(all) ;
                    allIssuesCard(all); 
            
                 const btn = document.createElement("button");
                 btn.classList.add("btn", "btn-primary")
                 btn.innerText = "All"
                 btn.addEventListener("click" , (e) =>   // click handling
                {
                    ActiveRemove(e); // event pathacchi 
                    showSpinner()
                setTimeout(()=>
                        {
                            displayIssueAll(all) ;
                            allIssuesCard(all);
                            removeSpinner();
                        }, 300)

                    
                })
                 
                parentToggle.appendChild(btn)

        }


        const displayIssueAll = (all) =>
        {
            const parentToggle =  document.getElementById("disPlayIssue");
            parentToggle.innerHTML =
                 `
                <div class="flex flex-row justify-start items-center space-x-2">
                    <div class="bg-gray-200 rounded-[50%] p-2">
                        <img src="./assets/Aperture.png" alt="" srcset="">
                    </div>
                    <div>
                        <h1 class="font-bold">${all.length} Issues</h1>
                        <p>Track and manage your project issues</p>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="flex flex-row space-x-2 items-center"><img src="./assets/Ellipse 2.svg" alt="" class="h-2 w-2">
                    <h3>Open</h3></div>
                    <div class="flex flex-row space-x-2 items-center"><img src="./assets/Ellipse 2 (1).svg" alt="" class="h-2 w-2">
                    <h3>Closed</h3></div>
                </div>
                 `

        }


const allIssuesCard = (all) => {
  const card = document.getElementById("allCard");
  card.innerHTML = "";


  all.forEach((items) => {

    const div = document.createElement("div");

    //  Priority Button 
    let priorityBtn = "";

    if (items.priority.toLowerCase() === "high") {
      priorityBtn = `<button class="btn btn-soft bg-[#FEECEC] text-[#EF4444] rounded-2xl px-5">HIGH</button>`;
    } 
    else if (items.priority.toLowerCase() === "medium") {
      priorityBtn = `<button class="btn btn-soft bg-[#FEF3C7] text-[#F59E0B] rounded-2xl px-5">MEDIUM</button>`;
    } 
    else if (items.priority.toLowerCase() === "low") {
      priorityBtn = `<button class="btn btn-soft bg-[#E5E7EB] text-[#6B7280] rounded-2xl px-5">LOW</button>`;
    }

    //  Status dhorbo 
    let borderColor = "";
    let statusIcon = "";

    if (items.status === "open") {
      borderColor = "border-green-700";
      statusIcon = "./assets/Open-Status.png";
    } 
    else if (items.status === "closed") {
      borderColor = "border-purple-700";
      statusIcon = "./assets/Closed- Status .png";
    }

    // Card e add korbo 
    div.innerHTML = `
      <div class="border-t-4 bg-base-100 border-solid ${borderColor} rounded-xl shadow-xl space-y-5 p-4">

        <div class="flex justify-between items-center">
          <img src="${statusIcon}" class="h-5 w-5" />
          ${priorityBtn}
        </div>

        <h1 class="text-lg font-semibold">${items.title}</h1>

        <p class="text-gray-500">${items.description}</p>

        <div class="flex space-x-4">
          ${getArr(items.labels)}
        </div>

        <div class="text-sm text-gray-400 space-y-1">
          <p>#${items.id} by ${items.author}</p>
          <p>${new Date(items.createdAt).toLocaleDateString()}</p>
        </div>

      </div>
    `;
  
    //Modal card handling
    div.addEventListener("click" , ()=> // catch whole div , when click => Modal triggers
    {
        showModalData(items)
    })

    //div parent e append korbo
    card.appendChild(div);
  });
};
    all_Issues()


//OPEN ...............................................................................................................
  
const open = (status) => {
    displayOpen(status);


};

        const displayOpen = (status) =>
        {
            const parentToggle =  document.getElementById("ToggleBtn");

                 const btn = document.createElement("button");
                 btn.classList.add("btn", "btn-soft")
                btn.innerText = "Open";

            btn.addEventListener("click", (e) => {

                    ActiveRemove(e);

                    showSpinner();

                    setTimeout(() => {
                        displayIssueOpen(status);
                        allIssuesCard(status);
                        removeSpinner();
                    },300);

                });
                parentToggle.appendChild(btn)
        }


        
        const displayIssueOpen = (all) =>
        {
            const parentToggle =  document.getElementById("disPlayIssue");
            parentToggle.innerHTML =
                 `
                <div class="flex flex-row justify-start items-center space-x-2">
                    <div class="bg-gray-200 rounded-[50%] p-2">
                        <img src="./assets/Aperture.png" alt="" srcset="">
                    </div>
                    <div>
                        <h1 class="font-bold">${all.length} Issues</h1>
                        <p>Track and manage your project issues</p>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="flex flex-row space-x-2 items-center"><img src="./assets/Ellipse 2.svg" alt="" class="h-2 w-2">
                    <h3>Open</h3></div>
                    <div class="flex flex-row space-x-2 items-center"><img src="./assets/Ellipse 2 (1).svg" alt="" class="h-2 w-2">
                    <h3>Closed</h3></div>
                </div>
                 `
            

        }

        
// CLOSED.................................................................................................

const closed = (status) => {

    displayClosed(status);

};


        const displayClosed = (status) =>
        {
            const parentToggle =  document.getElementById("ToggleBtn");

                 const btn = document.createElement("button");
                 btn.classList.add("btn", "btn-soft")
                 btn.innerText = "Closed"

               btn.addEventListener("click", (e) => {

                        ActiveRemove(e);

                        showSpinner();

                        setTimeout(() => {
                            displayIssueClosed(status);
                            allIssuesCard(status);
                            removeSpinner();
                        },300);

                    });

                parentToggle.appendChild(btn)

        }

        const displayIssueClosed = (all) =>
        {
            const parentToggle =  document.getElementById("disPlayIssue");
            parentToggle.innerHTML =
                 `
                <div class="flex flex-row justify-start items-center space-x-2">
                    <div class="bg-gray-200 rounded-[50%] p-2">
                        <img src="./assets/Aperture.png" alt="" srcset="">
                    </div>
                    <div>
                        <h1 class="font-bold">${all.length} Issues</h1>
                        <p>Track and manage your project issues</p>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="flex flex-row space-x-2 items-center"><img src="./assets/Ellipse 2.svg" alt="" class="h-2 w-2">
                    <h3>Open</h3></div>
                    <div class="flex flex-row space-x-2 items-center"><img src="./assets/Ellipse 2 (1).svg" alt="" class="h-2 w-2">
                    <h3>Closed</h3></div>
                </div>
                 `
            

        }





    