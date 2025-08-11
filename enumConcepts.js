var browser;
(function (browser) {
    browser[browser["brave"] = 0] = "brave";
    browser[browser["firefox"] = 1] = "firefox";
    browser[browser["edge"] = 2] = "edge";
    browser[browser["chrome"] = getVersion('chrome')] = "chrome"; //default value 0
})(browser || (browser = {}));
console.log(browser.chrome); // 0
console.log(browser); // 1
console.log("------------------------");
function getVersion(browserName) {
    if (browserName === "chrome") {
        return 115;
    }
    return 0;
}
console.log(browser.chrome); // 115
console.log("------------------------");
//string enum
var environment;
(function (environment) {
    environment["dev"] = "devpelopment";
    environment["qa"] = "qualityassurance";
    environment["prod"] = "production";
})(environment || (environment = {}));
console.log(environment);
console.log(environment.dev); // devpelopment
// Heterogeneous enum
var Status;
(function (Status) {
    Status["Active"] = "active";
    Status[Status["Inactive"] = 0] = "Inactive";
    Status[Status["pending"] = 1] = "pending";
})(Status || (Status = {}));
console.log(Status.Active); // { '0': 'Inactive', Active: 'active', pending:
console.log(Status.Inactive); // 0
console.log(Status.pending); // 1
