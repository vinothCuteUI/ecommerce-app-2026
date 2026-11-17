export const formatReviewCount = (count: number): string => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}k`;
  }
  return count.toString();
}

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`

export const omitProperties = <T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> => {
  const result = { ...obj };

  keys.forEach((key) => {
    delete result[key];
  });

  return result;
};

// Applied through Button's `style` prop so they always win over the size classes.
export const crimsonButtonStyle: React.CSSProperties = {
  backgroundColor: 'var(--primary-color)',
  fontSize: 11,
  paddingTop: 12,
  paddingBottom: 12,
}

export const grayButtonStyle: React.CSSProperties = {
  backgroundColor: '#efeff1',
  borderColor: 'transparent',
  color: '#1f2937',
  fontSize: 11,
  paddingTop: 12,
  paddingBottom: 12,
}