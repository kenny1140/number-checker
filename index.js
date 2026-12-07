function isPositive(number) {
  if (number > 0) {
    return true;
  } else {
    return false;
  }
}

function isNegative(number) {
  if (number < 0) {
    return true;
  } else {
    return false;
  }
}

function isZero(number) {
  if (number === 0) {
    return true;
  } else {
    return false;
  }
}

function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

let describeNumber = (number) => {
  return {
    positive: isPositive(number),
    negative: isNegative(number),
    zero: isZero(number),
    even: isEven(number),
    odd: !isEven(number),
  };
};
