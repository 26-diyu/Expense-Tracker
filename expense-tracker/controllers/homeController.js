app.controller("homeController", function ($scope) {

    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Get current logged in user
    let currentUser = localStorage.getItem("currentUser");

    // Find current user object
    let user = users.find(function (u) {
        return u.username === currentUser;
    });

    // Get transactions of the user
    $scope.transactions = user.transactions || [];

    // Initialize totals
    $scope.totalIncome = 0;
    $scope.totalExpense = 0;

    // Calculate totals
    $scope.transactions.forEach(function (t) {

        if (t.type === "income") {
            $scope.totalIncome += Number(t.amount);
        }

        if (t.type === "expense") {
            $scope.totalExpense += Number(t.amount);
        }

    });

    // Calculate balance
    $scope.balance = $scope.totalIncome - $scope.totalExpense;

    // Calculate savings rate
    if ($scope.totalIncome > 0) {
        $scope.savingsRate = (
            ($scope.balance / $scope.totalIncome) * 100
        ).toFixed(1);
    } else {
        $scope.savingsRate = 0;
    }

});