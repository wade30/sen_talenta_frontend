
import Button from "../../components/ui/Button.jsx";
import ProjetCard from "../../components/layouts/ProjetCard.jsx";
import TitreSection from "../../components/ui/TitreSection.jsx";
import BandeauPilote from "../../components/ui/BandeauPilote.jsx";

// Données statiques de démonstration.
// Aucun accès à la base de données et aucun paiement réel.
const projets = [
    {
        id: "p-001",
        slug: "album-fadioum-sessions",
        titre: "Fadioum Sessions — premier album live",
        description:
            "Un album enregistré en condition live à Foundiougne, mixé à Dakar, avec une tournée de restitution dans trois villes du Sine-Saloum. Chaque musicien est rémunéré ; les bénéfices alimentent un fonds de studio local.",
        resume:
            "Enregistrer en public un album de hip-hop en wolof et en sérère avec huit musiciens du Saloum.",
        categorie: "musique",
        secteur: "musique",
        objectif: 4500000,
        montant_collecte: 3120000,
        collecte: 3120000,
        contributeurs: 214,
        image: "/img/photos/projet-keur-maya.jpeg",
        imagePosition: "center 25%",
        porteur: {
            id: "t-001",
            nom: "Mame Diarra Sène",
            ville: "Foundiougne",
        },
        ville: "Foundiougne",
        region: "Fatick",
        statut: "publie",
        phase: "financement",
        progression: 69.33,
        vedette: true,
        fin: "2026-12-15",
    },
    {
        id: "p-002",
        slug: "tisser-lavenir-bogolan",
        titre: "Tisser l’avenir — collection capsule en bogolan",
        description:
            "Du coton filé localement, teint à la boue et aux plantes, coupé et cousu dans l’atelier du collectif. Les fonds financent les matières premières, un atelier partagé et un défilé à Dakar.",
        resume:
            "Une collection de douze pièces teintes à la main avec un collectif d’artisanes de Thiès.",
        categorie: "mode",
        secteur: "mode",
        objectif: 2800000,
        montant_collecte: 2800000,
        collecte: 2800000,
        contributeurs: 167,
        image: "/img/photos/projet-teranga-wear.jpeg",
        imagePosition: "center 25%",
        porteur: {
            id: "t-002",
            nom: "Aminata Cissé",
            ville: "Thiès",
        },
        ville: "Thiès",
        region: "Thiès",
        statut: "publie",
        phase: "financement",
        progression: 100,
        vedette: true,
        fin: "2026-11-30",
    },
    {
        id: "p-003",
        slug: "les-gardiens-du-delta",
        titre: "Les Gardiens du Delta — court-métrage documentaire",
        description:
            "Tournage sur quatre mois, équipe locale, montage et étalonnage à Saint-Louis. Diffusion prévue en projection plein air dans les quartiers filmés, puis en festival.",
        resume:
            "Vingt-six minutes auprès des pêcheurs de Guet Ndar face à la montée de la mer.",
        categorie: "audiovisuel",
        secteur: "audiovisuel",
        objectif: 6000000,
        montant_collecte: 1380000,
        collecte: 1380000,
        contributeurs: 91,
        image: "/img/photos/projet-racines.jpeg",
        imagePosition: "center 25%",
        porteur: {
            id: "t-003",
            nom: "Ibrahima Ndiaye",
            ville: "Saint-Louis",
        },
        ville: "Saint-Louis",
        region: "Saint-Louis",
        statut: "publie",
        phase: "financement",
        progression: 23,
        vedette: true,
        fin: "2026-12-20",
    },
    {
        id: "p-004",
        slug: "murs-de-medina",
        titre: "Murs de Médina — fresque collective",
        description:
            "Peinture murale en plein quartier, avec ateliers pour les jeunes riverains. Les habitants valident chaque maquette en réunion publique.",
        resume:
            "Dix artistes peignent la mémoire de la Médina sur les murs de trois rues.",
        categorie: "arts-visuels",
        secteur: "arts-visuels",
        objectif: 3200000,
        montant_collecte: 960000,
        collecte: 960000,
        contributeurs: 78,
        image: "/img/photos/projet-couleurs-fleuve.jpg",
        porteur: {
            id: "t-004",
            nom: "Collectif Teranga Color",
            ville: "Dakar",
        },
        ville: "Dakar",
        region: "Dakar",
        statut: "publie",
        phase: "financement",
        progression: 30,
        vedette: false,
        fin: "2026-12-10",
    },
    {
        id: "p-005",
        slug: "baobab-fm-podcast",
        titre: "Baobab Stories — podcast en six langues nationales",
        description:
            "Un studio mobile pour collecter les récits dans les villages, une équipe de traducteurs et une diffusion gratuite sur radio communautaire et en ligne.",
        resume:
            "Contes et récits d’aînés enregistrés puis diffusés en wolof, pulaar, sérère, diola, mandinka et français.",
        categorie: "contenu",
        secteur: "contenu",
        objectif: 1800000,
        montant_collecte: 1410000,
        collecte: 1410000,
        contributeurs: 132,
        image: "/img/photos/projet-afrogame.jpg",
        porteur: {
            id: "t-005",
            nom: "Fatou Binetou Faye",
            ville: "Mbour",
        },
        ville: "Mbour",
        region: "Thiès",
        statut: "publie",
        phase: "financement",
        progression: 78.33,
        vedette: false,
        fin: "2026-12-05",
    },
    {
        id: "p-006",
        slug: "festival-saloum-vibes",
        titre: "Saloum Vibes — festival de musiques urbaines",
        description:
            "Scène sur l’eau, ateliers de production musicale, battle de danse et marché d’artisans. Les recettes de billetterie reviennent au fonds d’amorçage des artistes programmés.",
        resume:
            "Trois jours de concerts, battles et ateliers sur les rives du Saloum.",
        categorie: "evenementiel",
        secteur: "evenementiel",
        objectif: 5200000,
        montant_collecte: 640000,
        collecte: 640000,
        contributeurs: 54,
        image: "/img/photos/projet-sunu-art.jpg",
        porteur: {
            id: "t-006",
            nom: "Foundiougne Hip Hop",
            ville: "Foundiougne",
        },
        ville: "Foundiougne",
        region: "Fatick",
        statut: "publie",
        phase: "financement",
        progression: 12.31,
        vedette: false,
        fin: "2026-12-18",
    },
];

export default function FeaturedProjects() {
    // Afficher les quatre premiers projets sur la page d'accueil.
    const projetsAccueil = projets.slice(0, 4);

    return (
        <section
            className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
            aria-labelledby="projets-a-la-une"
        >
            <TitreSection
                titre="Projets à la une"
                texte="Découvrez des projets inspirants portés par des talents artistiques et culturels."
                className="mb-2"
                action={
                    <Button to="/projects" variante="contour">
                        Voir tous les projets
                    </Button>
                }
            />

            <BandeauPilote className="mt-6" />

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {projetsAccueil.map((projet) => (
                    <ProjetCard
                        key={projet.id}
                        projet={projet}
                    />
                ))}
            </div>
        </section>
    );
}

// Export utile pour réutiliser les données dans les pages de détail
// et de contribution sans recopier les six projets.
export { projets };
