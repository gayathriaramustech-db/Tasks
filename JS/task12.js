function positiveArray(arr) {
    let positiveArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            positiveArr.push(arr[i]);
        }
    }
    return positiveArr;
}
    
let arr = [-1, 2, -3, 4, -5];
console.log(positiveArray(arr));