// Object Destructuring

const student = {
  'name': 'John Williamson',
  'age': 9,
  'std': 3,
  'subjects': ['Maths', 'English', 'EVS'],
  'parents': {
    'father': 'Brown Williamson',
    'mother': 'Sophia',
    'email': 'john-parents@abcde.com'
  },
  'address': {
    'street': '65/2, brooklyn road',
    'city': 'Carterton',
    'country': 'New Zealand',
    'zip': 5791
  }
}

const { name, age, meal = "bread" } = student;
console.log(name, age, meal); // John Williamson 9 bread

const { subjects, numberOfSubjects = subjects.length } = student;
console.log(numberOfSubjects);

// Adding aliases

const { std: standard } = student;
console.log(standard);

// once we use aliases we cannot use the original variable and it will give ref error
// console.log(std);

// nested object destructuring

// const { zip } = student.address;
// console.log(zip);

const { address: { zip } } = student;
console.log(zip);

// destructuring to the function parameters

function sendEmail(student) {
  console.log(`Sent an email to ${student.parents.email}`)
}

sendEmail(student);
// Above we have passed entire object as parameter

function sendEmail2({ parents: { email } }) {
  console.log(`Sent an email to ${email}`)
}

sendEmail2(student);

// destructure functions return value
const getStudent = () => {
  return {
    'name': 'John Williamson',
    'age': 9,
    'std': 3,
    'subjects': ['Maths', 'English', 'EVS'],
    'parents': {
      'father': 'Brown Williamson',
      'mother': 'Sophia',
      'email': 'john-parents@abcde.com'
    },
    'address': {
      'street': '65/2, brooklyn road',
      'city': 'Carterton',
      'country': 'New Zealand',
      'zip': 5791
    }
  }
}

const { name: anotherName, subjects: anotherSubjects } = getStudent();

console.log(anotherName, anotherSubjects);


// Destructuring within a loop

const students = [
  {
    'name': 'William',
    'grade': 'A'
  },
  {
    'name': 'Tom',
    'grade': 'A+'
  },
  {
    'name': 'Bob',
    'grade': 'B'
  }
];

for (let { name, grade } of students) {
  console.log(name, grade);
}

// Optional Chaining

const employee = {
  salary: {
    bonus: 300
  }
};

console.log(employee.department);//undefined

console.log(employee.department?.name)