export type Project = {
  number: string;
  slug: string;
  title: string;
  category: "Film & Animation" | "Web Design";
  type: string;
  description: string;
  visual: string;
  tag: string;
  videoFile?: string;
  youtubeVideoId?: string;
  posterFile?: string;
  captionsFile?: string;
  websiteUrl?: string;
};

// Keep filenames here in sync with public/media/local/.
// Website URLs can be added to the Clothing Store and VAIBA CRAFTS entries when ready.
export const projects: Project[] = [
  { number: "01", slug: "the-power-of-ramayana", title: "The Power of Ramayana", category: "Film & Animation", type: "AI mythology film", description: "A cinematic retelling inspired by the Ramayana, shaped through research, scene design and visual storytelling.", visual: "ramayana", tag: "MYTHOLOGY", youtubeVideoId: "wDPnlWodu58", posterFile: "the-power-of-ramayana.jpg", captionsFile: "the-power-of-ramayana-en.vtt" },
  { number: "02", slug: "metal-heart-rising", title: "Metal Heart Rising", category: "Film & Animation", type: "AI science-fiction film", description: "A futuristic robot story exploring technology, emotion and what it means to have a heart.", visual: "robot", tag: "SCI-FI", videoFile: "metal-heart-rising.mp4", posterFile: "metal-heart-rising.jpg", captionsFile: "metal-heart-rising-en.vtt" },
  { number: "03", slug: "metal-heart-rising-version-2", title: "Metal Heart Rising – Version 2", category: "Film & Animation", type: "AI science-fiction film", description: "A second version of the Metal Heart Rising robot film, presenting another take on the original science-fiction concept.", visual: "robot-two", tag: "SCI-FI", videoFile: "metal-heart-rising-version-2.mp4", posterFile: "metal-heart-rising-version-2.jpg" },
  { number: "04", slug: "fizz-soda-ad", title: "Fizz Soda Ad", category: "Film & Animation", type: "AI commercial advertisement", description: "A vibrant soda advertisement concept, created through AI-powered visual storytelling and cinematic editing.", visual: "fizz", tag: "ADVERTISING", videoFile: "fizz-soda-ad.mp4", posterFile: "fizz-soda-ad.png" },
  { number: "05", slug: "fizz-soda-ad-2", title: "Fizz Soda Ad 2", category: "Film & Animation", type: "AI commercial advertisement", description: "A second creative version of the Fizz Soda advertising concept, exploring another visual treatment for the same product idea.", visual: "fizz-two", tag: "ADVERTISING", videoFile: "fizz-soda-ad-2.mp4", posterFile: "fizz-soda-ad-2.png" },
  { number: "06", slug: "hare-vs-tortoise", title: "Hare vs Tortoise", category: "Film & Animation", type: "AI animated short film", description: "A fresh animated retelling of the classic race between the hare and the tortoise.", visual: "hare", tag: "FABLE", videoFile: "hare-vs-tortoise.mp4", posterFile: "hare-vs-tortoise.jpg" },
  { number: "07", slug: "sour-grapes", title: "Sour Grapes", category: "Film & Animation", type: "AI animated short film", description: "A visual retelling of the classic fable about desire, disappointment and the stories we tell ourselves.", visual: "grapes", tag: "FABLE", youtubeVideoId: "JAMXfrXIQkM", posterFile: "sour-grapes.jpg", captionsFile: "sour-grapes-en.vtt" },
  { number: "08", slug: "lion-and-the-mouse", title: "Lion and the Mouse", category: "Film & Animation", type: "AI animated short film", description: "A timeless fable reimagined as a playful animated short, bringing the lesson of kindness and friendship to life.", visual: "lion", tag: "STORYTELLING", youtubeVideoId: "N41E0KHqXQA", posterFile: "lion-and-the-mouse.jpg", captionsFile: "lion-and-the-mouse-en.vtt" },
  { number: "09", slug: "monkey-and-two-cats", title: "Monkey and Two Cats", category: "Film & Animation", type: "AI animated short film", description: "A lively short story about two cats, a clever monkey and the consequences of misplaced trust.", visual: "monkey", tag: "ANIMATION", youtubeVideoId: "uZUiV_9ati0", posterFile: "monkey-and-two-cats.jpg", captionsFile: "monkey-and-two-cats-en.vtt" },
  { number: "10", slug: "clothing-store", title: "Clothing Store", category: "Web Design", type: "E-commerce website", description: "A fashion-focused shopping experience designed around clear product discovery, elegant layouts and a smooth browsing journey.", visual: "fashion", tag: "E-COMMERCE" },
  { number: "11", slug: "vaiba-crafts", title: "VAIBA CRAFTS", category: "Web Design", type: "Home decor e-commerce", description: "A digital storefront concept for home decor and handcrafted finds, balancing warm visual character with easy shopping.", visual: "vaiba", tag: "E-COMMERCE" },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
