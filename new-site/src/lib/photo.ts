/** Turns a chosen picture into a small square JPEG data URL (about 5 to 15 KB), made entirely in the browser. */
export async function photoToAvatar(file: File, size = 160): Promise<string> {
  if (!file.type.startsWith('image/') || file.size > 12 * 1024 * 1024) throw new Error('unsupported')
  const url = URL.createObjectURL(file)
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('unreadable'))
      img.src = url
    })
    const side = Math.min(image.naturalWidth, image.naturalHeight)
    if (!side) throw new Error('unreadable')
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')
    if (!context) throw new Error('unsupported')
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, size, size)
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, size, size)
    for (const quality of [0.85, 0.72, 0.6, 0.5]) {
      const result = canvas.toDataURL('image/jpeg', quality)
      if (result.length <= 40000) return result
    }
    throw new Error('too large')
  } finally {
    URL.revokeObjectURL(url)
  }
}
