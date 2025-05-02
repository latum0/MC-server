// routes/userRoutes.js
import express from 'express';
import { loginUser, registerUser, getAllUsers, updateUserStatus } from '../controllers/userController.js';

// Importer les fonctions avec export nommé

const router = express.Router();
// Ajoutez cette nouvelle route PUT
router.put('/:id', updateUserStatus);
router.post('/login', loginUser); // Route pour la connexion
router.post('/signup', registerUser); // Route pour l'inscription
router.get('/clients', getAllUsers); // <-- route pour récupérer les clients


export default router;
