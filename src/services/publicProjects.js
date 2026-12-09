import { campaignAPI, projectAPI } from './api/services.js';

const asList = (response) => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.results)) return response.results;
    return [];
};

function mapProject(project, campaigns) {
    const campaign = campaigns.find(
        (item) => String(item.project_id) === String(project.id),
    );

    return {
        ...project,
        titre: project.title,
        resume: project.short_description,
        secteur:
            project.domain ||
            project.category ||
            project.project_type_label ||
            project.project_type,
        ville: project.city,
        image: project.cover_image,
        porteur: {
            id: project.project_holder?.id,
            nom:
                project.project_holder?.display_name ||
                project.project_holder_name,
        },
        objectif: Number(campaign?.goal_amount ?? project.estimated_budget ?? 0),
        collecte: Number(campaign?.amount_raised ?? 0),
        contributeurs: Number(campaign?.contributors_count ?? 0),
        fin: campaign?.end_date ?? null,
        progression: Number(campaign?.progress_percentage ?? 0),
        campaignId: campaign?.id ?? null,
        statut: project.status_label ?? project.status,
    };
}

export async function getPublicProjects() {
    const [projectsResponse, campaignsResponse] = await Promise.all([
        projectAPI.list({ page_size: 50 }),
        campaignAPI.listPublic({ page_size: 50 }),
    ]);

    const campaigns = asList(campaignsResponse);
    return asList(projectsResponse).map((project) =>
        mapProject(project, campaigns),
    );
}

export async function getPublicProject(id) {
    const [project, campaignsResponse] = await Promise.all([
        projectAPI.getById(id),
        campaignAPI.listPublic({ page_size: 50 }),
    ]);

    return mapProject(project, asList(campaignsResponse));
}
