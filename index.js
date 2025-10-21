// 1
// Хэрэглэгчээс тоо авна
// Хэрвээ тоо тэгш бол -> "Even"
// Хэрвээ сондгой бол -> "Odd" гэж хэвлэнэ
let number = window.prompt("insert an number");

if (number % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}
//
// if (number % 2 === 0) {
//   console.log("Even");
// } else if (number % 2 !== 0) {
//   console.log("Odd");
// }
// 2
// Нэг тоо өгөгдсөн байна
// Хэрвээ тоо > 0 бол -> "Positive"
// Хэрвээ тоо < 0 бол -> "Negative"
// Хэрвээ 0 бол -> "Zero" гэж хэвлэнэ
if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

//3
// Хэрэглэгчээс нас асууна
// Хэрвээ 13-аас доош -> "Child"
// 13–19 хооронд -> "Teenager"
// Үүнээс дээш -> "Adult" гэж хэвлэнэ
let age = window.prompt("age")
if (age < 13) {
  console.log("minor");
} else if (age <= 19) {
  console.log("teen");
} else {
  console.log("adult");
}
//4
// let password = "таны_нууц_үг"
// Хэрвээ урт нь < 6 бол -> "Weak"
// 6–10 хооронд бол -> "Moderate"
// 10-аас урт бол -> "Strong"
 let password = window.prompt("pass")
if (number.length < 6) {
  console.log("weak");
} else if (number.length <= 10) {
  console.log("moderate");
} else {
  console.log("strong");
}
//5
// Хэрэглэгчээс тоо авна
// Хэрвээ 3-д хуваагддаг бол -> "Fizz"
// Хэрвээ 5-д хуваагддаг бол -> "Buzz"
// Хэрвээ 3 болон 5-д хоёуланд нь хуваагддаг бол -> "FizzBuzz"
// Хэрвээ аль нь ч биш бол -> "3 эсвэл 5-д хуваагдахStrong
 let number1 = window.prompt("division")
if (number1 % 3 === 0) {
  console.log("fizz");
} else if (number1 % 5 === 0) {
  console.log("buzz");
} else if (number1 % 3 === 0 && number1 % 5 === 0){
  console.log("fizzbuzz");
} else {
    console.log('strong');
}
