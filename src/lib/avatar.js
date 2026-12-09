// Avatar de démonstration choisi de façon stable à partir d'un identifiant.
export const avatarDe = (id = '') => `/img/avatars/a${([...String(id)].reduce((s, c) => s + c.charCodeAt(0), 0) % 4) + 1}.jpg`;
