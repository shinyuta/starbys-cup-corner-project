const router = require('express').Router();
const sequelize = require('../../config/connection');
const { Cup, UserCup } = require('../../models');
const withAuth = require('../../middleware/withAuth');
const asyncHandler = require('../../middleware/asyncHandler');
const { receivePhoto, imageExtension, savePhoto, removePhoto } = require('../../middleware/upload');

const TYPES = ['cold cup', 'tumbler', 'mug', 'water bottle'];

const findProblem = ({ name, type, size, price }, extension) => {
  if (!name || name.length > 80) return 'Use a name of 1 to 80 characters.';
  if (!TYPES.includes(type)) return 'Pick a type.';
  if (!Number.isInteger(size) || size < 1 || size > 128) return 'Use a size from 1 to 128 oz.';
  if (!(price >= 0.01 && price <= 9999)) return 'Use a price from $0.01 to $9,999.';
  if (!extension) return 'Add a JPG, PNG or WebP photo.';
  return null;
};

router.post('/', withAuth, receivePhoto, asyncHandler(async (req, res) => {
  const details = {
    name: String(req.body.name ?? '').trim(),
    type: req.body.type,
    size: Number(req.body.size),
    price: Number(req.body.price),
  };
  const extension = req.file && imageExtension(req.file.buffer);
  const problem = findProblem(details, extension);
  if (problem) return res.status(400).json({ message: problem });

  const filename = await savePhoto(req.file.buffer, extension);
  try {
    const cup = await sequelize.transaction(async (transaction) => {
      const created = await Cup.create({ ...details, filename }, { transaction });
      await UserCup.create({ user_id: req.session.user_id, cup_id: created.id }, { transaction });
      return created;
    });
    return res.json({ redirect: `/cup/${cup.id}` });
  } catch (err) {
    await removePhoto(filename);
    throw err;
  }
}));

router.post('/:id/remove', withAuth, asyncHandler(async (req, res) => {
  const listing = { user_id: req.session.user_id, cup_id: req.params.id };
  const cup = (await UserCup.findOne({ where: listing })) && (await Cup.findByPk(req.params.id));
  if (!cup) return res.status(404).json({ message: "That isn't one of your cups." });

  await sequelize.transaction(async (transaction) => {
    await UserCup.destroy({ where: { cup_id: cup.id }, transaction });
    await cup.destroy({ transaction });
  });
  await removePhoto(cup.filename);
  return res.json({ redirect: '/account' });
}));

module.exports = router;
