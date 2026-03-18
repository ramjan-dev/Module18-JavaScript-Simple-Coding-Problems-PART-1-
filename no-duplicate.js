/**
 * 
 * array has some duplicate elements
 * []
 */

const biryaniKhor = ['abul', 'babul', 'cabul', 'abul', 'babul', 'dabul', 'kabul', 'cabul'];

const numbers = [1, 5, 61, 5, 87, 7, 5, 81, 61];

function noDuplicate(array) {
    const uniquer = [];
    for (const item of array) {
        if (uniquer.includes(item) === false) {
            uniquer.push(item);
        }
    }
    return uniquer
}
const uniqueArray = noDuplicate(biryaniKhor);




console.log(uniqueArray)