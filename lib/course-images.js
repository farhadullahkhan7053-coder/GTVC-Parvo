// Local, version-controlled course visuals. Generated photographs are illustrative, not campus documentation.
const courseImages = {
  'dae-computer-hardware': '/courses/computer-hardware.webp',
  'dae-dress-designing-making-level-5': '/courses/dress-designing.webp',
  'diploma-information-technology-dit': '/courses/information-technology.webp',
  'beauty-hair-therapy-level-2': '/campus/beauty-lab.jpg',
  'fashion-designing-level-2': '/courses/fashion-designing.webp',
  'computer-operator-level-2': '/courses/computer-operator.webp',
  'autocad-computer-aided-design': '/courses/autocad.webp',
  'architecture-assistantship': '/courses/architecture.webp',
  'graphics-designing-level-3': '/courses/graphic-designing.webp',
  'web-development-level-3': '/courses/web-development.webp',
};

export function getCourseImage(course) {
  const fallback = courseImages[course.slug];
  const source = course.image?.trim();
  // Retain newly uploaded course images, replacing stale legacy Unsplash or missing upload paths.
  const isLegacy = source?.includes('images.unsplash.com') || /^\/uploads\/(computer_lab|dress_design_class2|typing|bedsheet_cushion_curtains)\.jpg$/.test(source || '');
  const src = (source && !isLegacy ? source : fallback) || null;
  return { src, illustrative: Boolean(src?.startsWith('/courses/')) };
}
