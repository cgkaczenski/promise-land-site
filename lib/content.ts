import donations from "@/content/donations.json";
import posts from "@/content/posts.json";
import site from "@/content/site.json";
import { Post, Product } from "@/types";

interface Filter {
  isFeatured?: boolean;
}

const toImages = (urls: string[]) => urls.map((url) => ({ id: url, url }));

export const siteContent = site;

export const getPosts = ({ isFeatured }: Filter = {}): Post[] =>
  posts
    .filter((post) => !isFeatured || post.isFeatured)
    .map((post) => ({ ...post, images: toImages(post.images) }))
    .sort((a, b) => a.date.localeCompare(b.date));

export const getProducts = ({ isFeatured }: Filter = {}): Product[] =>
  donations
    .filter((donation) => !isFeatured || donation.isFeatured)
    .map(({ stripePriceId, images, ...donation }) => ({
      ...donation,
      images: toImages(images),
    }));

export const getProduct = (id: string): Product | undefined =>
  getProducts().find((product) => product.id === id);

export const getStripePriceId = (id: string): string | undefined =>
  donations.find((donation) => donation.id === id)?.stripePriceId;
