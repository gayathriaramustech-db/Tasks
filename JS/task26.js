function difference(arr1,arr2) {
    const result=arr1.filter(x=> !arr2.includes(x));
    return result;
}
const arr1=[1,2,3,4,5];
const arr2=[4,5,6,7,8];
console.log(difference(arr1,arr2));