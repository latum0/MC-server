// controllers/userController.js
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';



// Fonction pour se connecter
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(401).json({ message: "Mot de passe incorrect" });

    // Ajoute ce log pour vérifier la clé secrète
    console.log('JWT_SECRET:', process.env.JWT_SECRET); // Cela va afficher la clé secrète dans la console

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,  // Utilisation de la variable d'environnement
      { expiresIn: '1d' }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Erreur serveur:', err);  // Affiche l'erreur complète dans la console
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// Fonction pour s'inscrire

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "L'utilisateur existe déjà" });
    }

    // Hachage du mot de passe
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Création de l'utilisateur
    const newUser = new User({
      name,
      email,
      passwordHash: hashedPassword,
    });

    // Sauvegarde de l'utilisateur dans la base de données
    const savedUser = await newUser.save();

    // Création du token JWT
    const token = jwt.sign(
      { id: savedUser._id, email: savedUser.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Retourner la réponse avec le token et les informations de l'utilisateur
    res.status(201).json({
      token,
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
      },
    });
  } catch (err) {
    console.error('Erreur serveur:', err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
// Fonction pour récupérer tous les utilisateurs
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');  // Assure-toi que tu récupères les données correctement
    res.status(200).json(users);  // Répond avec les utilisateurs
  } catch (err) {
    console.error('Erreur serveur:', err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
const handleUpdateClient = async (clientId, newStatus) => {
  try {
    const response = await fetch(`/api/clients/${clientId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: newStatus }),
    });
    
    const data = await response.json();

    if (!response.ok) {
      console.error('Erreur lors de la modification:', data);
      throw new Error(data.message || 'Erreur inconnue');
    }

    console.log('Client mis à jour:', data);
    // Mettre à jour l'état local ou effectuer d'autres actions ici
  } catch (err) {
    console.error('Erreur lors de la modification:', err);
  }
};

export const updateUserStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).select('-passwordHash');

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    console.error("Erreur lors de la mise à jour du statut :", err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
