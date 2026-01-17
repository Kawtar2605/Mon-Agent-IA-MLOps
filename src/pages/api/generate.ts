import { GoogleGenerativeAI } from "@google/generative-ai";
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // On vérifie que c'est bien une requête POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  // On utilise ta clé valide
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: "Le prompt est vide" });
    }

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // On demande à l'IA de générer le code
    const result = await model.generateContent(`Génère uniquement le code JSX React pour : ${prompt}`);
    const response = await result.response;
    const text = response.text();
    
    // On renvoie la réponse au format JSON
    return res.status(200).json({ text });
  } catch (error) {
    console.error("Erreur détaillée:", error);
    return res.status(500).json({ error: "L'IA ne répond pas, vérifie ta clé API ou ta connexion." });
  }
}