const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list")
const transactionFormEl = document.getElementById("transaction-form")
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [] ;



// ADDING TRANSACTION ON BUTTON CLICK
transactionFormEl.addEventListener("submit" , addTransaction) ;
function addTransaction(e){
    e.preventDefault();
    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value);

    transactions.push({
        id: Date.now(),
        description,
        amount
    });

    descriptionEl.value = "";
    amountEl.value = "";

    localStorage.setItem("transactions",JSON.stringify(transactions));

    updateTranactionList();
    updateSummary();
}



// UPDATING TO THE LIST
updateTranactionList = ()=>{
    transactionListEl.innerHTML = "" ;

    const sortedTransaction = [...transactions].reverse() ;

    sortedTransaction.forEach((transaction) =>{
        const ele = createTranactionElement(transaction) ;
        transactionListEl.appendChild(ele) ;
        
    })
}

// CREATING LIST ELEMENT
function createTranactionElement(ele){
    const li = document.createElement("li") ;
    li.classList.add("transaction") ;
    li.classList.add(ele.amount > 0 ? "inc" : "exp") ;

    li.innerHTML = `
        <span>${ele.description}</span>
        <span>${ele.amount.toLocaleString("en-IN", {style: "currency",currency: "INR"}) }
            <button class = "delete-btn" onclick = "removeTransaction(${ele.id})" > x </button>
        </span>
    `

    return li ;
}







// UPDATING THE SUMMARY SECTION
function updateSummary() {
    const balance = transactions.reduce((acc,trans) => acc + trans.amount , 0) ;

    const income  = transactions.filter(trans => trans.amount > 0).reduce((acc,trans) => acc + trans.amount , 0) ;
    const expenses  = transactions.filter(trans => trans.amount < 0).reduce((acc,trans) => acc + trans.amount , 0);

    balanceEl.textContent = balance.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });

    incomeAmountEl.textContent = income.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });

    expenseAmountEl.textContent = expenses.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
    
    console.dir(new Intl.NumberFormat("en-IN"));
}







function removeTransaction(id){

    transactions = transactions.filter(trans => trans.id !== id);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    updateTranactionList();
    updateSummary();
}




// INITIAL RENDER
updateTranactionList();
updateSummary();