function getUserInfomation(customerId) {
    if (typeof customerId === "number") {
        return customerId + "_saravanan";
    }
    else if (typeof customerId === "string") {
        return "saravanan";
    }
}
console.log(getUserInfomation(123)); // 123_saravanan
console.log(getUserInfomation("123")); // saravanan
var userId;
userId = 123;
userId = "SaravananTester";
console.log(userId); // SaravananTester
