try {
  console.log('A');
} catch (errorA) {
  try {
    console.log('B');
  } catch (errorB) {
    console.log(errorA, errorB);
    throw new Error('Message', { cause: errorB });
  }
}
