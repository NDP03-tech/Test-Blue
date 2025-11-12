function maxYieldLength(yields) {
  let maxSum = -Infinity;
  let currentSum = 0;
  let currentLength = 0;
  let maxLength = 0;

  for (const y of yields) {
    if (currentSum <= 0) {
      currentSum = y;
      currentLength = 1;
    } else {
      currentSum += y;
      currentLength += 1;
    }

    if (currentSum > maxSum) {
      maxSum = currentSum;
      maxLength = currentLength;
    }
  }

  return maxLength;
}
