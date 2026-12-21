function difference(arr1,arr2) {
    let result1=arr1.filter(x => !arr2.includes(x));
    let result2=arr2.filter(x => !arr1.includes(x));
    return result1.concat(result2);
}
const arr1=[1,2,3,4,5];
const arr2=[4,5,6,7,8];
console.log(difference(arr1,arr2));