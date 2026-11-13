export const formatReviewCount = (count: number): string => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}k`;
  }
  return count.toString();
}

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`
