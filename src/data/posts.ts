import { getCollection, type CollectionEntry } from 'astro:content';
export type Post = CollectionEntry<'posts'>;
export type Moment = CollectionEntry<'anlar'>;
export type Note = CollectionEntry<'notlar'>;
export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
}
const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
export async function getMoments() {
  const all = await getCollection('anlar', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
}
export async function getNotes() {
  const all = await getCollection('notlar', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
}
export function when(p: Post | Moment) {
  if (p.data.date_label) return p.data.date_label;
  const d = p.data.date;
  return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
