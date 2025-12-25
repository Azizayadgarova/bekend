const express = require('express')
const router = express.Router()

const {
	createProject,
	getProjects,
	updateProject,
	deleteProject,
} = require('../controllers/projectController')

// ❌ multer YO‘Q
router.post('/', createProject)
router.get('/', getProjects)
router.put('/:id', updateProject)
router.delete('/:id', deleteProject)

module.exports = router
