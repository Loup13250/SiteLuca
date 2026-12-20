// Les photos sont dans src/assets/categories/<dossier>/ : 001.webp (grande) et 001-mini.webp (vignette).
// La photo 001 sert de couverture.
const files = import.meta.glob('../assets/categories/*/*.webp', { eager: true, query: '?url', import: 'default' });

const photosOf = (folder) =>
  Object.keys(files)
    .filter((path) => path.includes(`/categories/${folder}/`) && !path.endsWith('-mini.webp'))
    .sort()
    .map((path) => ({ full: files[path], mini: files[path.replace('.webp', '-mini.webp')] }));

const category = (id, title, service, groups) => {
  const photos = groups.flatMap(([folder, group]) => photosOf(folder).map((p) => ({ ...p, group })));
  return { id, title, service, photos, groups: groups.map(([, group]) => group).filter(Boolean) };
};

export const categories = [
  category('soirees', 'Soirées & DJ', 'Soirée / DJ', [['soirees']]),
  category('collectivites', 'Événements & Collectivités', 'Événement / Collectivité', [['collectivites']]),
  category('concerts', 'Concerts & Festivals', 'Concert / Festival', [['concerts']]),
  category('fetes', 'Fêtes & Célébrations', 'Fête (mariage, baptême, anniversaire)', [['fetes']]),
  category('sport', 'Sport', 'Sport', [['sport']]),
  category('portraits', 'Portraits', 'Portrait', [['portraits']]),
  category('immobilier', 'Immobilier', 'Immobilier', [['immobilier']]),
  category('autres', 'Autres', 'Autre projet', [['autres']]),
];
