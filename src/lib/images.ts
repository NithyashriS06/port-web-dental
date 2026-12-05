export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
};

function pexels(
  id: string,
  alt: string,
  width: number,
  height: number,
  credit: string,
): ImageAsset {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&h=${height}&fit=crop`,
    alt,
    width,
    height,
    credit,
  };
}

/**
 * Central image registry. Every photograph is licensed stock from Pexels and
 * is used as illustrative demonstration imagery. Replace each entry with real
 * clinic photography before launch.
 */
export const images = {
  hero: pexels(
    "3845810",
    "A dentist and patient smiling together during a dental checkup",
    1200,
    1400,
    "Anna Shvets via Pexels",
  ),
  about: pexels(
    "19976589",
    "Two dental professionals examining a patient in a modern treatment room",
    1200,
    800,
    "Arda Kaykısız via Pexels",
  ),
  why: pexels(
    "6627374",
    "A dentist adjusting a light above a patient during a checkup",
    1200,
    800,
    "kaboompics via Pexels",
  ),
  general: pexels(
    "3845653",
    "A dentist checking a patient's teeth during a routine visit",
    800,
    600,
    "Anna Shvets via Pexels",
  ),
  cosmetic: pexels(
    "6529110",
    "A dental light curing treatment during a cosmetic dentistry visit",
    800,
    600,
    "cottonbro studio via Pexels",
  ),
  orthodontics: pexels(
    "3779705",
    "A dentist wearing a mask examining a patient with dental instruments",
    800,
    600,
    "Andrea Piacquadio via Pexels",
  ),
  implants: pexels(
    "6812558",
    "A dentist examining a patient using modern dental equipment",
    800,
    600,
    "Pavel Danilyuk via Pexels",
  ),
  pediatric: pexels(
    "18524124",
    "A dental professional gently examining a patient in a bright clinic",
    800,
    600,
    "Ayberk Mirza via Pexels",
  ),
  preventive: pexels(
    "19976592",
    "A dentist examining a patient with modern diagnostic equipment",
    800,
    600,
    "Arda Kaykısız via Pexels",
  ),
  dentist1: pexels(
    "19976583",
    "Dental professionals working together in a modern clinic",
    800,
    1000,
    "Arda Kaykısız via Pexels",
  ),
  dentist2: pexels(
    "34007057",
    "A dentist in a modern clinic focused on patient care",
    800,
    1000,
    "khezez via Pexels",
  ),
  dentist3: pexels(
    "7803051",
    "A dentist reviewing dental images with a patient in a clinic",
    800,
    1000,
    "Nadezhda Moryak via Pexels",
  ),
  gallery1: pexels(
    "6812524",
    "A dentist performing a checkup in a modern dental clinic",
    800,
    600,
    "Pavel Danilyuk via Pexels",
  ),
  gallery2: pexels(
    "4269694",
    "A dental professional using a small mirror during an examination",
    800,
    600,
    "Cedric Fauntleroy via Pexels",
  ),
  gallery3: pexels(
    "3845766",
    "A dentist providing care in a clean, modern treatment room",
    800,
    600,
    "Anna Shvets via Pexels",
  ),
  gallery4: pexels(
    "3845625",
    "A smiling patient during a dental checkup",
    800,
    600,
    "Anna Shvets via Pexels",
  ),
  gallery5: pexels(
    "18523995",
    "Dental professionals attending to a patient in a modern clinic",
    800,
    600,
    "Ayberk Mirza via Pexels",
  ),
} as const;

export type ImageKey = keyof typeof images;
