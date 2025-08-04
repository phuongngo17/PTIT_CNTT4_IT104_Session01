sortArr = (arr1, arr2) => {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        console.log("phần tử k phải là mảng");
        return;
    }
    let i = 0, j = 0;
    let resultArr = [];
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            resultArr.push(arr1[i]);
            i++;
        } else {
            resultArr.push(arr2[j]);
            j++;
        }
        while (i < arr1.length) {
            resultArr.push(arr1[i]);
            i++;
        }
        return resultArr;
    }
    console.log(sortArr([1,2,3,5,9],[4,6,7,8]));
    
}