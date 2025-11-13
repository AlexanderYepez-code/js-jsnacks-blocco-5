const nums = [2, 8, 4, 7, 12, 87];
// const numspari = nums.filter((numeri) => {
//     if(numeri %2===0){
//         return true
//     }
// })
//oppure
const numspari = nums.filter((numeri => numeri % 2 === 0))
console.log(numspari)
// Crea un array a partire dall'array nums, che abbia solo i numeri pari
// Risultato: [2, 8, 4, 12]