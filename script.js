let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateSummary() {

    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction, index) {

        if (transaction.type === "income") {
            income = income + transaction.amount;
        } 
        else {
            expenses = expenses + transaction.amount;
        }

    });

    let balance = income - expenses;

    // Display on website
    document.getElementById("balance").innerText = "₹" + balance;
    document.getElementById("income").innerText = "₹" + income;
    document.getElementById("expenses").innerText = "₹" + expenses;

     let transactionList = document.getElementById("transaction-list");
     transactionList.innerHTML = "";

    transactions.forEach(function(transaction, index) {

    let div = document.createElement("div");

    div.classList.add("transaction");

    let name = document.createElement("span");
    name.innerText = transaction.description;

    let amount = document.createElement("span");

    if (transaction.type === "income") {
        amount.innerText = "+ ₹" + transaction.amount;
        amount.classList.add("positive");
    } 
    else {
        amount.innerText = "- ₹" + transaction.amount;
        amount.classList.add("negative");
    }

    div.appendChild(name);
    div.appendChild(amount);
    
    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";

    deleteButton.addEventListener("click", function() {

    transactions.splice(index, 1);

    updateSummary();

    });

    div.appendChild(deleteButton);

    transactionList.appendChild(div);
    
});

    // Display in console (for testing)
    console.log("Income:", income);
    console.log("Expenses:", expenses);
    console.log("Balance:", balance);

    localStorage.setItem("transactions", JSON.stringify(transactions));
}



let form = document.getElementById("transaction-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    console.log("Form submitted!");



let description = document.getElementById("description").value;
let amount = Number(document.getElementById("amount").value);
console.log(typeof amount);

let type = document.getElementById("type").value;


   let transaction = {
    description: description,
    amount: amount,
    type: type
    
};

console.log(transaction);

transactions.push(transaction);

updateSummary();

console.log(transactions);


console.log(description);
console.log(amount);
console.log(type);
  
});

updateSummary();



