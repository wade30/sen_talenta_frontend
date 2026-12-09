import { z } from 'zod';
import { TEL_SN } from '../../config/payments.js';
import { ROLES_INSCRIPTION } from '../../config/roles.js';

export const motDePasse = z.string()
    .min(10, 'Au moins 10 caractères.')
    .regex(/[a-z]/, 'Ajoutez une minuscule.').regex(/[A-Z]/, 'Ajoutez une majuscule.')
    .regex(/\d/, 'Ajoutez un chiffre.');

export const schemaConnexion = z.object({
    email: z.string().min(1, 'Saisissez votre email.').email('Adresse email invalide.'),
    password: z.string().min(1, 'Saisissez votre mot de passe.'),
});

export const schemaInscription = z.object({
    role: z.enum(ROLES_INSCRIPTION, { message: 'Choisissez votre profil.' }),
    prenom: z.string().trim().min(2, 'Prénom requis.').max(60),
    nom: z.string().trim().min(2, 'Nom requis.').max(60),
    email: z.string().email('Adresse email invalide.'),
    telephone: z.string().trim().refine((v) => v === '' || TEL_SN.test(v), 'Numéro sénégalais attendu, ex. 77 123 45 67.').optional(),
    password: motDePasse,
    confirmation: z.string(),
    cgu: z.literal(true, { message: 'Vous devez accepter les conditions.' }),
}).refine((d) => d.password === d.confirmation, { path: ['confirmation'], message: 'Les mots de passe ne correspondent pas.' });

export const schemaEmail = z.object({ email: z.string().email('Adresse email invalide.') });
export const schemaNouveauMdp = z.object({ password: motDePasse, confirmation: z.string() })
    .refine((d) => d.password === d.confirmation, { path: ['confirmation'], message: 'Les mots de passe ne correspondent pas.' });
