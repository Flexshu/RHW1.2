import http from "http";
import { sum, sumEven, numberOfNumbers } from "./myfunclib.js";

const server = http.createServer((req, res) => {
    let end = "";
    end += "Sum: " + sum() + "<br>";
    end += "Sum of even numbers: " + sumEven() + "<br>";
    end += "Number of numbers: " + numberOfNumbers;
    res.writeHead(200, {"Content-Type": "text/html"});
    res.end(end);
});

server.listen(3212, () => {
    console.log("Server running on port 3212");
});