const sum = (firstNumber,secondNumber) => {
    return firstNumber + secondNumber;
}

const result = sum(10, 20);

console.log("sum = ",result);

// HOF
// 1. Hàm trả về 1 hàm khác là tham số
function greet(name) {
    return `Hello ${name}`;
}

function processUserInput(callback){
    // callback <=> greet 
    const name = "RE" ;
    console.log(callback(name));
    // Dòng 19 tương đương với đoạn code : greet(name)
}

processUserInput(greet);

// 2.Hàm trả về 1 hàm khác
function multiplyBy(x) {
    return function (y) {
        return x * y ;
    }
}

const double = multiplyBy(2);
