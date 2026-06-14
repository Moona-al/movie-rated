import { Article, Movie } from "@/types";
import { MOCK_ARTICLES } from "./mockData";
import { getMovieDetails } from "./tmdb";

// Retrieve all static articles
export async function getArticles(): Promise<Article[]> {
  return MOCK_ARTICLES;
}

// Helper to calculate reading time
function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200;
  const noOfWords = text.split(/\s+/).length;
  const minutes = Math.ceil(noOfWords / wordsPerMinute);
  return `${minutes} min read`;
}

// Retrieve single article by slug (falling back to dynamic generation)
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  // Check if it's one of the mock articles
  const staticArticle = MOCK_ARTICLES.find((a) => a.slug === slug);
  if (staticArticle) return staticArticle;

  // Otherwise, check if this is a dynamic movie slug (format: review-movieId or movie-movieId)
  const idMatch = slug.match(/^(?:review|movie)-(\d+)$/);
  if (!idMatch) return null;

  const movieId = parseInt(idMatch[1]);
  try {
    const movie = await getMovieDetails(movieId);
    return generateDynamicArticle(movie, slug);
  } catch (error) {
    console.error("Error generating dynamic article for slug:", slug, error);
    return null;
  }
}

// Generate dynamic review article from a Movie object
export function generateDynamicArticle(movie: Movie, slug?: string): Article {
  const finalSlug = slug || `review-${movie.id}`;
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : new Date().getFullYear();
  const genresText = movie.genres?.map((g) => g.name).join(", ") || "Cinema";
  const ratingText = movie.vote_average ? `${movie.vote_average}/10` : "Unrated";

  const articleContent = `
# Review: ${movie.title} (${year}) — A Deep Dive into the Visual Narrative

### The Cinematic Landscape of ${movie.title}
Directed with ambition and written with a sharp focus on modern storytelling conventions, *${movie.title}* has taken audiences by storm. Marking its release in ${year}, the film blends elements of **${genresText}** to construct a narrative that is both intellectually engaging and visually arresting.

At its core, the film explores the central theme: *"${movie.tagline || "A journey that explores the limits of human experience."}"*

---

### Production Design & Cinematic Quality
From a technical standpoint, *${movie.title}* is nothing short of spectacular. If we look closely at the cinematic language, the director employs a stunning color palette that contrasts bright, hopeful scenes with dark, claustrophobic settings.

The overview of the film sets up high stakes:
> "${movie.overview}"

The camera work utilizes wide angles to capture the scale of the environment, placing characters against vast, imposing backdrops that underscore their psychological isolation. The sound design is equally impressive, utilizing ambient tracks and sudden silences to build tension. The editing keeps a steady rhythm, guiding the audience through complex structural shifts without losing the emotional center.

---

### Character Dynamics and Top Performances
The strength of the narrative rests heavily on the chemistry and depth of its cast. Characters are forced to make high-stakes decisions that challenge their personal ethics, giving the actors ample material to deliver career-defining performances. The emotional beats land with precision, and the script avoids cheap sentimentality, opting instead for raw, honest dialogue.

---

### The Verdict: Is it a Masterpiece?
With a strong critical reception and a TMDB user rating of **${ratingText}**, *${movie.title}* is undoubtedly one of the most talked-about films of its time. 

Whether you are a casual moviegoer or an academic film theorist, this release offers layers of meaning that reward repeat viewings. It stands as a testament to creative risk-taking, showing that massive cinematic scale does not have to come at the expense of a personal, intimate story.

**PeaceVerse Rating: 4.5 / 5 Stars**
  `.trim();

  return {
    slug: finalSlug,
    title: `Why ${movie.title} (${year}) is a Cinematic Triumph You Can't Miss`,
    excerpt: `Exploring the technical achievements, narrative structure, and thematic depth of the latest ${genresText} release, ${movie.title}.`,
    content: articleContent,
    coverImage: movie.backdrop_path || "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1200",
    author: {
      name: "PeaceVerse Editorial",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150"
    },
    date: movie.release_date || new Date().toISOString().split("T")[0],
    readingTime: calculateReadingTime(articleContent),
    movieId: movie.id,
    category: movie.genres?.[0]?.name || "Drama"
  };
}

// Retrieve related articles
export async function getRelatedArticles(currentSlug: string, category: string): Promise<Article[]> {
  const all = await getArticles();
  // Filter out the current article, and try to match the category
  const filtered = all.filter((a) => a.slug !== currentSlug);
  const matchedCategory = filtered.filter((a) => a.category.toLowerCase() === category.toLowerCase());

  if (matchedCategory.length >= 3) {
    return matchedCategory.slice(0, 3);
  }

  // Fallback to random if there aren't enough of the same category
  return filtered.slice(0, 3);
}
