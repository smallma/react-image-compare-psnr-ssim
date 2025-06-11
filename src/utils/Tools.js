export const formatUnit = (value) => {
  if (value >= 1024 * 1024) {
    return `${(value / (1024 * 1024)).toFixed(2)} GB`;
  } else if (value >= 1024) {
    return `${(value / 1024).toFixed(2)} MB`;
  }
  return `${value.toFixed(2)} kB`;
};