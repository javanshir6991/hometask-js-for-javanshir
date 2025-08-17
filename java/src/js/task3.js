function areAnagrams(str1, str2) {
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();

    // eger uzunluq ferqlidirse birbasa sehvdirrrr
    if (str1.length !== str2.length) return false;


    let sorted1 = str1.split("").sort().join("");
    let sorted2 = str2.split("").sort().join("");

    return sorted1 === sorted2;
}

// Test
console.log(areAnagrams("listen", "silent")); 