var app = angular.module("expenseApp", ["ngRoute"]);

app.config(function($routeProvider){

$routeProvider

.when("/signin",{
templateUrl:"views/login.html",
controller:"authController"
})

.when("/home",{
templateUrl:"views/home.html",
controller:"homeController"
})

.when("/transactions",{
templateUrl:"views/transactions.html",
controller:"transactionController"
})

.when("/analysis",{
templateUrl:"views/analysis.html",
controller:"analysisController"
})

.otherwise({
redirectTo:"/signin"
});

});


/* ADD THIS PART */

app.run(function($rootScope){

$rootScope.currentUser = localStorage.getItem("currentUser");

});