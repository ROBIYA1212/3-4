
function doubleValues(arr) {
    return arr.map(function(item) {
        return item * 2;
    });
}

console.log(doubleValues([1, 2, 3]));
console.log(doubleValues([4, 1, 1, 1, 4]));
console.log(doubleValues([2, 2, 2, 2, 2, 2]));



function removeEverySecond(arr) {
    return arr.filter(function(item, index) {
        return index % 2 === 0;
    });
}

console.log(removeEverySecond(["Привет", "Пока", "Снова привет"]));
console.log(removeEverySecond([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(removeEverySecond(["Пока", { город: "Бишкек" }]));


function changeSigns(arr) {
    return arr.map(function(item) {
        return -item;
    });
}

console.log(changeSigns([1, 2, 3, 4, 5]));
console.log(changeSigns([1, -2, 3, -4, 5]));
console.log(changeSigns([]));
console.log(changeSigns([0]));



function getElement(arr, count) {
    return arr.slice(0, count);
}

console.log(getElement([0, 1, 2, 3, 5, 8, 13], 3));
console.log(getElement([0, 1, 2, 3, 5, 8, 13], 5));



function divisibleByIndex(arr) {
    return arr.filter(function(item, index) {
        return index !== 0 && item % index === 0;
    });
}

console.log(divisibleByIndex([22, -6, 32, 82, 9, 25]));
console.log(divisibleByIndex([68, -1, 1, -7, 10, 10]));
console.log(divisibleByIndex([11, -11]));



function replaceStrings(arr) {
    return arr.map(function(item) {
        if (typeof item === "string") {
            return null;
        }
        return item;
    });
}

console.log(replaceStrings([4, 6, "Ivan", 5, "Denis"]));