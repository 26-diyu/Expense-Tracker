app.controller("authController", function($scope, $location, $rootScope){

    $rootScope.currentUser = localStorage.getItem("currentUser");
    $scope.currentUser = localStorage.getItem("currentUser");
    
    $scope.showRegister = false;
    
    $scope.loginUser = {};
    $scope.registerUser = {};
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    $scope.toggleRegister=function(){
    $scope.showRegister=true;
    };
    
    $scope.toggleLogin=function(){
    $scope.showRegister=false;
    };
    
    $scope.login = function(){

        let users = JSON.parse(localStorage.getItem("users")) || [];
        
        let foundUser = users.find(function(u){
        return u.username === $scope.loginUser.username &&
               u.password === $scope.loginUser.password;
        });
        
        if(foundUser){
        
        localStorage.setItem("currentUser", foundUser.username);
        
        $rootScope.currentUser = foundUser.username;
        
        $location.path("/home");
        
        }else{
        alert("Invalid Username or Password");
        }
        
    };
    
    $scope.logout=function(){
    
    localStorage.removeItem("currentUser");
    
    $scope.currentUser=null;
    
    $location.path("/signin");
    
    };
    
    $scope.register=function(){
    
    if($scope.registerUser.password !== $scope.registerUser.confirmPassword){
    
    alert("Passwords do not match");
    return;
    
    }
    
    let newUser={
    username:$scope.registerUser.username,
    password:$scope.registerUser.password,
    transactions:[]
    };
    
    users.push(newUser);
    
    localStorage.setItem("users",JSON.stringify(users));
    
    alert("Account created");
    
    $scope.showRegister=false;
    
    };
    
    });