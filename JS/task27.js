function distinct(arr) {

    let result = arr.filter((num, index) => {
        return arr.indexOf(num) === index;
    });

    return result;
}

console.log(distinct([1, 2, 3, 2, 4, 3, 5, 1]));
