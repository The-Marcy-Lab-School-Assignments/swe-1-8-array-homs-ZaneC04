// find
const getUserById = (users, id) => {
  return users.find(user => user.id === id)
};

// findIndex
const getIndexOfApple = (arr) => {
  appleIndex = arr.findIndex(fruit => fruit.name === 'apple')
  if (!appleIndex) {
    return -1
  }
  return appleIndex
};

// reduce
const getSquaredTotal = (arr) => {
  return arr.reduce((total, num) => total + num * num, 0);
};

// every
const hasOnlyEvenNumbers = (arr) => {
  if (arr.length === 0) {
    return false
  }
  return arr.every(num => num % 2 === 0)
};

// some
const anyGreaterThan10 = (arr) => {
  return arr.some(num => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => {
  return arr.map(num => Math.round(num));
};

const onlyStrings = (arr) => {
  return arr.filter(i => typeof i === 'string');
};

const stringsToLength = (arr) => {
  return arr.map(str => str.length);
};

const totalGreaterThanGiven = (arr, given) => {
  return arr.reduce((total, num) => total + num, 0) > given
};

const numberOfLongWords = (arr) => {
  const longWords = arr.filter(str => str.length > 4);
  if (longWords.length === 0) {
    return 0
  }
  return longWords.length;
};

const numberOfCharacters = (str) => {
  const freq = {};
  str.split('').forEach(char => freq[char] ? freq[char]++ : freq[char] = 1)
  return freq
};

const removeJerkFromCompany = (arr) => {
  arr.splice(arr.findIndex(person => person.personality === 'jerk'), 1)
};

const chosenCoordinates = (arr, num) => {
  return arr.find(pair => pair[0] + pair[1] === num);
};

// Sorting Functions
const sortWords = (arr) => {
  return arr.toSorted();
};

const sortNumbers = (arr) => {
  return arr.toSorted((a, b) => a - b);
};

const sortNumbersBetter = (arr, isDescending) => {
  const newArr = arr.toSorted((a, b) => a - b)
  if (isDescending === true) {
    return newArr.reverse()
  }
  return newArr
};

const sortUsersByOrder = (arr) => {
  return arr.toSorted((a, b) => a.order - b.order)
};

const sortUsersByName = (arr) => {
  return arr.toSorted((a, b) => {
    if (a.name.toLowerCase() < b.name.toLowerCase()) {
      return -1
    } else if (a.name.toLowerCase() > b.name.toLowerCase()) {
      return 1
    } else {
      return 0
    }
  })
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
