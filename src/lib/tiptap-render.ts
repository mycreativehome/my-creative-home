import { generateHTML } from '@tiptap/html';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';

const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
  }),
  Link.configure({ openOnClick: false, HTMLAttributes: { rel: 'noopener', target: '_blank' } }),
  Image,
];

export function tiptapToHTML(doc: unknown): string {
  if (!doc || typeof doc !== 'object') return '';
  try {
    return generateHTML(doc as any, extensions);
  } catch {
    return '';
  }
}

export const tiptapExtensions = extensions;
