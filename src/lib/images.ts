// Central image config. Import local assets from src/assets.
import logo from "../assets/logo.png";
import heroBanner from "../assets/hero_banner.png";
import heroBanner2 from "../assets/hero_banner2.png";

// Category tiles - mapped to custom user assets
import catSaree from "../assets/saree_royal_silk.png";
import catSalwar from "../assets/salwar_designer.png";
import catDress from "../assets/salwar_festive.png";
import catBedsheet from "../assets/saree_elegant_cotton.png";

// Products — Sarees
import royalSilkSaree from "../assets/saree_royal_silk.png";
import royalSilkSaree2 from "../assets/saree_royalS-silk2.png";
import banarasiSilkSaree from "../assets/saree_banarasi_silk.png";
import banarasiSilkSaree2 from "../assets/saree_banarasi_silk2.png";
import elegantCottonSaree from "../assets/saree_elegant_cotton.png";
import weddingSaree from "../assets/saree_banarasi_silk.png";

// Products — Salwar / Dress
import designerSalwarSet from "../assets/salwar_designer.png";
import festiveSalwarSet from "../assets/salwar_festive.png";
import printedKurtiMaterial from "../assets/salwar_designer.png";
import chanderiDressMaterial from "../assets/salwar_festive.png";

// Products — Bedsheets (Reusing saree assets for demo as requested)
import premiumBedsheet from "../assets/saree_elegant_cotton.png";
import softLinenBedsheet from "../assets/saree_banarasi_silk2.png";

// Instagram tiles (Reusing uploaded custom assets for demo feed)
import ig1 from "../assets/saree_royal_silk.png";
import ig2 from "../assets/saree_royalS-silk2.png";
import ig3 from "../assets/saree_banarasi_silk.png";
import ig4 from "../assets/salwar_designer.png";
import ig5 from "../assets/salwar_festive.png";
import ig6 from "../assets/saree_elegant_cotton.png";

export const images = {
  logo,
  heroBanner,
  heroBanner2,

  // Category tiles
  catSaree,
  catSalwar,
  catDress,
  catBedsheet,

  // Products — Sarees
  royalSilkSaree,
  royalSilkSaree2,
  banarasiSilkSaree,
  banarasiSilkSaree2,
  elegantCottonSaree,
  weddingSaree,

  // Products — Salwar / Dress
  designerSalwarSet,
  festiveSalwarSet,
  printedKurtiMaterial,
  chanderiDressMaterial,

  // Products — Bedsheets
  premiumBedsheet,
  softLinenBedsheet,

  // Instagram tiles
  ig1,
  ig2,
  ig3,
  ig4,
  ig5,
  ig6,
};

export type ImageKey = keyof typeof images;
