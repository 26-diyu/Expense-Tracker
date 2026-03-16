app.controller("analysisController", function($scope,$timeout){

    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    let currentUser = localStorage.getItem("currentUser");
    
    let user = users.find(u => u.username === currentUser);
    
    $scope.selectedType="all";
    
    $scope.updateCharts=function(){
    
    let categoryTotals={};
    
    let incomeTotal=0;
    let expenseTotal=0;
    
    $scope.totalTransactions=0;
    $scope.incomeCount=0;
    $scope.expenseCount=0;
    
    user.transactions.forEach(function(t){
    
    if($scope.selectedType==="all" || t.type===$scope.selectedType){
    
    $scope.totalTransactions++;
    
    if(t.type==="income"){
    
    $scope.incomeCount++;
    incomeTotal+=parseFloat(t.amount);
    
    }
    
    if(t.type==="expense"){
    
    $scope.expenseCount++;
    expenseTotal+=parseFloat(t.amount);
    
    if(!categoryTotals[t.title]){
    categoryTotals[t.title]=0;
    }
    
    categoryTotals[t.title]+=parseFloat(t.amount);
    
    }
    
    }
    
    });
    
    let labels=Object.keys(categoryTotals);
    let data=Object.values(categoryTotals);
    
    $timeout(function(){
    
        let pie = document.getElementById("categoryChart");

        if (pie) {
        
        new Chart(pie, {
        type: "pie",
        
        data: {
        labels: labels,
        
        datasets: [{
        data: data,
        
        backgroundColor: [
        "#ff6384",
        "#36a2eb",
        "#ffce56",
        "#4bc0c0",
        "#9966ff",
        "#ff9f40"
        ],
        
        borderWidth: 2
        }]
        },
        
        options: {
        
        responsive: true,
        
        plugins: {
        
        legend: {
        position: "bottom"
        },
        
        title: {
        display: true,
        text: "Expense Distribution by Category"
        }
        
        }
        
        }
        
        });
        
        }
    
        let bar = document.getElementById("incomeExpenseChart");

        if (bar) {
        
        new Chart(bar, {
        
        type: "bar",
        
        data: {
        
        labels: ["Income", "Expense"],
        
        datasets: [{
        
        label: "Amount",
        
        data: [incomeTotal, expenseTotal],
        
        backgroundColor: [
        "#28a745",
        "#dc3545"
        ],
        
        borderRadius: 8,
        barThickness: 60
        
        }]
        
        },
        
        options: {
        
        responsive: true,
        
        plugins: {
        
        legend: {
        display: false
        },
        
        title: {
        display: true,
        text: "Income vs Expense Comparison"
        }
        
        },
        
        scales: {
        y: {
        beginAtZero: true
        }
        }
        
        }
        
        });
        
        }
    
    },200);
    
    };
    
    $scope.updateCharts();
    
    });