export function getBookImageSrc(photoName) {
  if (!photoName) return '/book/imge1.jpeg'
  if (
    photoName.startsWith('data:') ||
    photoName.startsWith('blob:') ||
    photoName.startsWith('http') ||
    photoName.startsWith('/')
  ) {
    return photoName
  }
  return `/book/${photoName}`
}
