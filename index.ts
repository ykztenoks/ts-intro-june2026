let num = 5
num = 10
num = 2

let isBald: boolean
let num2: number

let obj: object
let myArr: []
let numArr: number[]
let strArr: Array<string>
let str: any

numArr = [1, 2, 3, 4]

function getFavoriteNumber(): number {
  return 911
}

async function getSomeStr(): Promise<string> {
  return "hi there"
}

const students: string[] = ["Dante", "Chukwudi", "Sara"]

const studentsHappy = students.map((student) => {
  console.log(student)

  return student + "!"
})

// let numForStudent = 1
// studentsHappy.forEach((student) => {
//   student = numForStudent
//   numForStudent++
// })

let statusCode: number | string
statusCode = 200
statusCode = "not found"

type Cohort = {
  name: string
  year: number
  course: string
  teacher: Teacher
}

type Student = {
  name: string
  year: number
  cohort: Cohort
}

interface Teacher {
  name: string
  year: number
  cohort?: Cohort
}

// could be redefined interface Teacher
// interface Teacher {
//   name: string
//   age: number
//   cohort: Cohort
// }

const webdevGerman: Cohort = {
  name: "FULLTIME MARCH",
  year: 2026,
  course: "WEB DEV",
  teacher: { name: "daniel", year: 26 },
}

const webdevEurope: Cohort = {
  name: "PART TIME ",
}
