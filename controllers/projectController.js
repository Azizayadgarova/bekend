const Project = require('../models/Project');

const createProject = async (req, res) => {
  try {
    const { img, name, about, advantages, newFeature, link } = req.body;

    if (!img) {
      return res.status(400).json({ message: 'Image URL majburiy' });
    }

    const project = await Project.create({
      img,
      name,
      about,
      advantages,
      newFeature,
      link,
    });

    res.status(201).json(project);
  } catch (error) {
    console.error('createProject error:', error);
    res.status(400).json({ message: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const lang = req.query.lang || 'en';
    const projects = await Project.find();

    const localized = projects.map(p => ({
      _id: p._id,
      img: p.img,
      name: p.name[lang],
      about: p.about[lang],
      advantages: p.advantages[lang],
      newFeature: p.newFeature[lang],
      link: p.link,
    }));

    res.json(localized);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: 'Project topilmadi' });

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: 'Project topilmadi' });

    res.json({ message: 'O‘chirildi' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
};
