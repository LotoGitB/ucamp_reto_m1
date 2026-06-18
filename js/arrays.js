let numbers = [1, 2,7, 3,10, 4, 5,15, 6, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19, 20];

console.log("Números: ", numbers);

//numbers.forEach(function(elemnt) {
//    console.log("Número: ", elemnt);
//});

numbers.sort(function(a, b) {
    return a - b;
});

console.log("Números ordenados: ", numbers);

let newNumbersArrayObjects = numbers.map(function(element, index) {
    return {
      number: element,
      posicion: index
    };
});

console.log("Números: ",newNumbersArrayObjects);