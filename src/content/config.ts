import { defineCollection, z } from "astro:content";

const releases = defineCollection({
  type: "content",
  schema: z.object({
    artist: z.array(z.string()).min(1),
    title: z.string().min(1),
    quote: z.string().min(1),
    artwork: z.string().min(1),
    releaseDate: z.string().min(1),
    description: z.string().min(1),
    tags: z.array(z.string()),
    youtubeUrl: z.string().optional(),
    spotifyUrl: z.string().optional(),
    bandcampUrl: z.string().optional(),
    bandcampPlayer: z
      .object({
        iframeUrl: z.string().optional(),
        height: z.string().optional(),
      })
      .optional(),
  }),
});

const artists = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string().min(1),
    subtitle: z.string().min(1),
    tags: z.array(z.string()),
    image: z.string().min(1),
    country: z.string().optional(),
    city: z.string().optional(),
    socialUrls: z
      .object({
        facebook: z.string().optional(),
        instagram: z.string().optional(),
        soundcloud: z.string().optional(),
        bandcamp: z.string().optional(),
        spotify: z.string().optional(),
        youtube: z.string().optional(),
      })
      .optional(),
  }),
});

const gallery = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    link: z.string().min(1),
    tags: z.array(z.string()),
    kind: z.enum(["image", "press", "youtube", "soundcloud"]),
    iframeUrl: z.string().optional(),
  }),
});

export const collections = {
  releases,
  artists,
  gallery,
};
