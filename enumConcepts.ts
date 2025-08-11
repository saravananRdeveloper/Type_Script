enum browser {
    brave,
    firefox,
    edge,
    chrome =getVersion('chrome')//default value 0
    
}
console.log(browser.chrome); // 0
console.log(browser); // 1
console.log("------------------------");
function getVersion(browserName: string) :number{
    if (browserName === "chrome") {
        return 115;
    }
    return 0;

}
console.log(browser.chrome); // 115


console.log("------------------------");

//string enum
enum environment {
    dev = "devpelopment",
    qa = "qualityassurance",
    prod = "production"
}
console.log(environment); 
console.log(environment.dev); // devpelopment

// Heterogeneous enum
enum Status{
    Active = "active",
    Inactive = 0,
    pending
}
console.log(Status.Active); // { '0': 'Inactive', Active: 'active', pending:
console.log(Status.Inactive); // 0
console.log(Status.pending); // 1