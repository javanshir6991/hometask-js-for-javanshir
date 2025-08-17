function countWords(str) {
    str = str.trim();

    if (str === "") return 0;

    let parts = str.split(" ");

    let words = parts.filter(word => word !== "");

    return words.length;
}

// Testlər
console.log(countWords("Salam qaqa necesen"));      // 3
console.log(countWords("   Men   kod yaziram   ")); // 3
console.log(countWords(""));                        // 0
console.log(countWords("   "));                     // 0