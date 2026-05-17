function addData(){

    const amount = document.getElementById("amount").value;
    const reason = document.getElementById("reason").value;
    const bank = document.getElementById("bank").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if(amount === "" || reason === "" || bank === "" || category === "" || date === ""){
        alert("Please fill all fields");
        return;
    }

    const tableBody = document.getElementById("tableBody");

    const row = document.createElement("tr");

    // Color rules
    if(amount >= 500 && amount < 1000){
        row.classList.add("green");
    }
    else if(amount >= 1000 && amount < 5000){
        row.classList.add("yellow");
    }
    else if(amount >= 5000){
        row.classList.add("red");
    }

    row.innerHTML = `
        <td>${amount}</td>
        <td>${reason}</td>
        <td>${bank}</td>
        <td>${category}</td>
        <td>${date}</td>
    `;

    tableBody.appendChild(row);

    // Clear inputs
    document.getElementById("amount").value = "";
    document.getElementById("reason").value = "";
    document.getElementById("bank").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";

}

function filterTable(){

    const input = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#tableBody tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        if(text.includes(input)){
            row.style.display = "";
        }
        else{
            row.style.display = "none";
        }

    });

}