function getUserInfomation(customerId: (string | number)) {
    if (typeof customerId === "number") {
        return customerId + "_saravanan";
    }else
    if (typeof customerId === "string") {
        return "saravanan";
    }
}
console.log(getUserInfomation(123)); // 123_saravanan
console.log(getUserInfomation("123")); // saravanan

let userId: string | number;
userId = 123; // Error: Type 'boolean' is not assignable to type 'string | number'.
userId = "SaravananTester";
console.log(userId); // SaravananTester