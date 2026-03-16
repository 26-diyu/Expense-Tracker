app.controller("transactionController",function($scope){

    $scope.newTransaction={};
    
    let users=JSON.parse(localStorage.getItem("users"));
    
    let currentUser=localStorage.getItem("currentUser");
    
    let user=users.find(u=>u.username===currentUser);
    
    $scope.transactions=user.transactions;
    
    $scope.addTransaction=function(){
    
    user.transactions.push({
    
    title:$scope.newTransaction.title,
    amount:$scope.newTransaction.amount,
    type:$scope.newTransaction.type
    
    });
    
    localStorage.setItem("users",JSON.stringify(users));
    
    $scope.newTransaction={};
    
    };
    
    $scope.deleteTransaction=function(index){
    
    user.transactions.splice(index,1);
    
    localStorage.setItem("users",JSON.stringify(users));
    
    };
    
    });