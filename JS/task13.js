function MaxArray(arr) {
    let positiveArr = [];
    let max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
    
let arr = [4,24,56,78,80,47,6];
console.log(MaxArray(arr));