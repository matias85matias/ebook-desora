// Descarga las dos fotos de banco de la demo (Pexels, licencia libre para uso comercial, sin atribución obligatoria) y las guarda
// en public/img/, en el tamaño que usa la página. No vienen en el paquete: vienen de la fuente, por este script.
//
// uso (en la raíz del proyecto): npm run fotos
//
// - passagem.webp: la foto fija detrás del vaso que crece (la transición del hero al manifiesto);
// - janela.webp: la foto de dentro de las letras del nombre, en la apertura del hero.
// Créditos y páginas de las fotos: arquivos/receitas/LEIA.md (y la sección "Personalizar" de la guía, para cambiarlas por las tuyas).
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const SAI = join(import.meta.dirname, '..', 'public', 'img');
const cdn = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2800`;

const FOTOS = [
  { id: 36457777, arquivo: 'passagem.webp', nome: 'bowl de açaí con cuchara de plata (y glmmes)' },
  { id: 34227829, arquivo: 'janela.webp', nome: 'bowl de açaí con frutos rojos' },
];

await mkdir(SAI, { recursive: true });
for (const f of FOTOS) {
  const resposta = await fetch(cdn(f.id));
  if (!resposta.ok) throw new Error(`no pude descargar la foto ${f.id} (${resposta.status}): descárgala desde la página en arquivos/receitas/LEIA.md`);
  const original = Buffer.from(await resposta.arrayBuffer());
  await sharp(original).resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 92 }).toFile(join(SAI, f.arquivo));
  console.log(`ok public/img/${f.arquivo}  ← ${f.nome}`);
}
