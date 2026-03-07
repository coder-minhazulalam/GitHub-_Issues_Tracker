         console.log("Home page Loading...");


// const activeRmvBtn = (e) => {
//   const buttons = document.querySelectorAll("#ToggleBtn button");

//   buttons.forEach((btn) => {
//     btn.classList.remove("btn-primary");
//     btn.classList.add("btn-soft", "text-black");
//   });

//   e.currentTarget.classList.remove("btn-soft");
//   e.currentTarget.classList.add("btn-primary");
// };

        // activeRmvBtn()

        //  document.getElementById("allBtn").addEventListener(("click") , () =>
        // {
             
        // })


        const all_Issues = () =>
        {
            fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
            .then((res) => res.json())
            .then((allIssue) => console.log(allIssue.data))
        }

        // const displayAll = (all) =>
        // {
        //     const parentTog
        // }

        all_Issues()