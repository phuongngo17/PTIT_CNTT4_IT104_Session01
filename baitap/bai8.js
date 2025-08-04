arr = (arr1, arr2, index) => {
    if (!Array.isArray(arr1) || !Array.isArray(arr2) || typeof index !== 'number') {
        console.log("phần tử không phải là mảng");
        
    }
    if (typeof index !== 'number' || !Number.isInteger(index) || index < 0 || index > arr1.length) {
        console.log("vị trí chèn k hợp lệ");
        return;
    }
    const result = [
        ...arr1.slice(0, index),
        ...arr2,
        ...arr1.slice(index)
    ];
    return result;
}
console.log(arr([1,2,3,7,8],[4,5,6],3));
