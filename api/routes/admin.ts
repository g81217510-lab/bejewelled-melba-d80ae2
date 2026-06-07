import { requireAdmin } from '../middleware/requireAdmin.js'
import { Router } from 'express'
import adminAuth from './adminAuth.js'
import adminCategories from './adminCategories.js'
import adminParts from './adminParts.js'
import adminSettings from './adminSettings.js'

const router = Router()

router.use('/auth', adminAuth)
router.use(requireAdmin)
router.use('/settings', adminSettings)
router.use('/categories', adminCategories)
router.use('/parts', adminParts)

export default router

