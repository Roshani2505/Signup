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
