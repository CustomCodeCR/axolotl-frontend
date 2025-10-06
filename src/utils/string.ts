export function toCapitalized(str: string): string {
  const words = str.split(' ')
  const stitched = []
  for (const word of words) {
    stitched.push(word[0].toUpperCase() + word.slice(1).toLowerCase())
  }
  return stitched.join(' ')
}