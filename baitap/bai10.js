strCharacters = (arr) => {
    const rou = {};
    for (let str of arr) {
        let key = str.split('').sort().join('');
        if (!rou[key]) {
            rou[key] = [];
        }
        rou[key].push(str);
    }
    return Object.values(rou);
}
console.log(["eat", "tea", "tan", "ate", "nat", "bat"]);
console.log(strCharacters(["eat", "tea", "tan", "ate", "nat", "bat"]));

