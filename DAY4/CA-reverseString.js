function reverseString(test)

{
    let rev=""
    for (let i = test.length-1; i >= 0; i--) {
        
        rev=rev+test[i]
        
    }
    return rev

}
console.log(reverseString("Testleaf"));