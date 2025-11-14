function signup(userName) {
    let users = ["user1", "user2", "user3"]; 
    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}
console.log(signup("ViajyLaxmi"));
console.log(signup("roshani"));



function login(userName, password) {
    let users = ["user1", "user2", "user3"];
    let correctPassword = "Emp@123";

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    } else {
        if (password === correctPassword) {
            return "Login Successful...";
        } else {
            return "Wrong Password....";
        }
    }
}
console.log(login("user1", "Emp@123"));
console.log(login("user2", "wrong"));
console.log(login("newUser", "Emp@123"));
