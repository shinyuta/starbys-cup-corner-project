const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const multer = require('multer');

const IMAGES = path.join(__dirname, '../public/images');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
}).single('photo');

// Goes by the file's own first bytes, since names and types can be faked.
const imageExtension = (buffer) => {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'jpg';
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return null;
};

const receivePhoto = (req, res, next) =>
  upload(req, res, (err) => {
    if (!err) return next();
    if (!(err instanceof multer.MulterError)) return next(err);
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Use a photo under 5 MB.' : 'That photo could not be uploaded.';
    return res.status(400).json({ message });
  });

// Returns the name stored on the cup, relative to public/images.
const savePhoto = async (buffer, extension) => {
  const filename = `uploads/${crypto.randomUUID()}.${extension}`;
  await fs.mkdir(path.join(IMAGES, 'uploads'), { recursive: true });
  await fs.writeFile(path.join(IMAGES, filename), buffer);
  return filename;
};

// The seeded photos are shared, so only uploaded ones are ever deleted.
const removePhoto = async (filename) => {
  if (filename.startsWith('uploads/')) await fs.rm(path.join(IMAGES, filename), { force: true });
};

module.exports = { receivePhoto, imageExtension, savePhoto, removePhoto };
