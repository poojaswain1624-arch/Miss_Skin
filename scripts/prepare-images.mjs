import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");
const BASE_UPLOADS = "https://misskin.in/wp-content/uploads";

const HERO_SOURCES = [
  {
    name: "01-portrait",
    src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1796986944520_35cec717.jpg",
    cropRightFrac: 0.055,
    cropBottomFrac: 0.055,
  },
  {
    name: "02-cheek-lens",
    src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1796986944545_e8b5eae7.jpg",
    cropRightFrac: 0.055,
    cropBottomFrac: 0.055,
  },
  {
    name: "03-skin-texture",
    src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1796986944566_26b62ddc.jpg",
    cropRightFrac: 0.055,
    cropBottomFrac: 0.055,
  },
  {
    name: "04-collagen",
    src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1796986944441_5960bc73.jpg",
    cropRightFrac: 0.055,
    cropBottomFrac: 0.055,
  },
];

const REMOTE_ASSETS = [
  {
    key: "logo",
    out: "brand/logo",
    url: `${BASE_UPLOADS}/2025/09/WhatsApp_Image_2025-09-04_at_12.22.03_454e61ec-removebg-preview-3.png`,
    maxWidth: 400,
    keepPng: true,
  },
  {
    key: "aboutClinic",
    out: "about/serene-treatment",
    url: `${BASE_UPLOADS}/2026/10/Serene-IV-Spa-Treatment-768x1152.png`,
    maxWidth: 768,
  },
  {
    key: "clinicInterior",
    out: "clinic/interior",
    url: `${BASE_UPLOADS}/elementor/thumbs/misskin-clinic-interior-02-rvmt8y5865d9jgzvpdbdt0xdk0g5n6x3a5rcn6bheo.jpg`,
    maxWidth: 600,
  },
  {
    key: "treatmentHydrafacial",
    out: "treatments/hydrafacial",
    url: `${BASE_UPLOADS}/elementor/thumbs/Luxurious-Hydrafacial-Glow-rvmuw0c5avaopagwvjkja9fmbpifufwutek2s39ud4.png`,
    maxWidth: 600,
  },
  {
    key: "treatmentBotox",
    out: "treatments/botox",
    url: `${BASE_UPLOADS}/elementor/thumbs/Calm-Botox-Treatment-in-a-Spa-rvmuvvmycp4938nqmzjefsmbcs5lrye74randpgt88.png`,
    maxWidth: 600,
  },
  {
    key: "treatmentHifu",
    out: "treatments/hifu",
    url: `${BASE_UPLOADS}/elementor/thumbs/HIFU-Facial-Lifting-Treatment-rvmuvbwcd6d8bfgeu908hflmvouwab7u21lgawa2uw.png`,
    maxWidth: 600,
  },
  {
    key: "treatmentPeel",
    out: "treatments/chemical-peel",
    url: `${BASE_UPLOADS}/elementor/thumbs/Luxurious-Facial-Peel-Treatment-rvmuv69b865idrolr6kh2h0vbdmp04lg19ojf8ifw8.png`,
    maxWidth: 600,
  },
  {
    key: "treatmentLaser",
    out: "treatments/laser-hair-removal",
    url: `${BASE_UPLOADS}/elementor/thumbs/Laser-Hair-Removal-Spa-Treatment-rvmuvm8kgcrdv51e5vh4quzpexfxmzcvrgrskxuqyg.png`,
    maxWidth: 600,
  },
  {
    key: "treatmentMnrf",
    out: "treatments/mnrf",
    url: `${BASE_UPLOADS}/elementor/thumbs/Relaxing-Microneedling-Facial-Treatment-rvmuvgljbcjnxh9l2t1dbwexum7qcsqhqouvpa33zs.png`,
    maxWidth: 600,
  },
  {
    key: "treatmentIv",
    out: "treatments/iv-glutathione",
    url: `${BASE_UPLOADS}/2026/10/Luxurious-Citrus-IV-Therapy-Spa.png`,
    maxWidth: 600,
  },
  {
    key: "testimonialPreethi",
    out: "testimonials/preethi",
    url: `${BASE_UPLOADS}/2026/10/Screenshot-2026-10-31-134913.png`,
    maxWidth: 500,
  },
  {
    key: "testimonialRani",
    out: "testimonials/rani",
    url: `${BASE_UPLOADS}/2026/10/Screenshot-2026-10-31-135410.png`,
    maxWidth: 500,
  },
  {
    key: "testimonialHaritha",
    out: "testimonials/haritha",
    url: `${BASE_UPLOADS}/2026/10/Screenshot-2026-10-31-135738.png`,
    maxWidth: 500,
  },
  {
    key: "blogAcne",
    out: "blog/acne-treatment",
    url: `${BASE_UPLOADS}/2026/10/acne-treatment-bangalore-misskin.png`,
    maxWidth: 800,
  },
  {
    key: "blogBarrier",
    out: "blog/damaged-skin-barrier",
    url: `${BASE_UPLOADS}/2026/10/damaged-skin-barrier-dermatologist-consultation-misskin-bangalore-1024x683.png`,
    maxWidth: 800,
  },
  {
    key: "blogCarbonPeel",
    out: "blog/carbon-laser-peel",
    url: `${BASE_UPLOADS}/2026/10/carbon-laser-peel-oily-skin-misskin-bangalore.png`,
    maxWidth: 800,
  },
  {
    key: "blogHydrafacial",
    out: "blog/hydrafacial-oily-skin",
    url: `${BASE_UPLOADS}/2026/09/hydrafacial-oily-skin-misskin-bangalore.png`,
    maxWidth: 800,
  },
  {
    key: "results1Before",
    out: "results/r1-before",
    url: "https://misskin-demo.vercel.app/assets/results/r1-before.webp",
    maxWidth: 1200,
  },
  {
    key: "results1After",
    out: "results/r1-after",
    url: "https://misskin-demo.vercel.app/assets/results/r1-after.webp",
    maxWidth: 1200,
  },
  {
    key: "results2Before",
    out: "results/r2-before",
    url: "https://misskin-demo.vercel.app/assets/results/r2-before.webp",
    maxWidth: 1200,
  },
  {
    key: "results2After",
    out: "results/r2-after",
    url: "https://misskin-demo.vercel.app/assets/results/r2-after.webp",
    maxWidth: 1200,
  },
  {
    key: "results3Before",
    out: "results/r3-before",
    url: `${BASE_UPLOADS}/2025/09/before.png`,
    maxWidth: 1200,
  },
  {
    key: "results3After",
    out: "results/r3-after",
    url: `${BASE_UPLOADS}/2025/09/after.png`,
    maxWidth: 1200,
  },
  {
    key: "docRajaram",
    out: "doctors/dr-rajaram-sundaramurthy",
    url: `${BASE_UPLOADS}/2026/10/Dr.-Rajaram-Sundaramurthy.jpg`,
    maxWidth: 800,
  },
  {
    key: "docKalyani",
    out: "doctors/dr-kalyani-raghavan",
    url: `${BASE_UPLOADS}/2026/10/Dr.-Kalyani-Raghavan.jpeg`,
    maxWidth: 800,
  },
  {
    key: "docNandhini",
    out: "doctors/dr-nandhini-m",
    url: `${BASE_UPLOADS}/2026/10/Dr.-Nandhini-M.jpg`,
    maxWidth: 800,
  },
  {
    key: "docShreya",
    out: "doctors/dr-shreya-b",
    url: `${BASE_UPLOADS}/2026/10/Dr.-Shreya-B.jpeg`,
    maxWidth: 800,
  },
  {
    key: "docChetan",
    out: "doctors/dr-chetan-k",
    url: `${BASE_UPLOADS}/2026/11/WhatsApp-Image-2026-11-06-at-4.23.12-PM.jpeg`,
    maxWidth: 800,
  },
];

function downloadBuffer(url) {
  return new Promise((resolve, reject) => {
    const get = (u, redirects = 0) => {
      if (redirects > 5) return reject(new Error("Too many redirects"));
      https
        .get(u, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
          if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            return get(res.headers.location, redirects + 1);
          }
          if (res.statusCode !== 200) {
            return reject(new Error(`HTTP ${res.statusCode} for ${u}`));
          }
          const chunks = [];
          res.on("data", (c) => chunks.push(c));
          res.on("end", () => resolve(Buffer.concat(chunks)));
        })
        .on("error", reject);
    };
    get(url);
  });
}

async function makeBlurDataUrl(inputBuffer) {
  const buf = await sharp(inputBuffer).resize(20, null, { withoutEnlargement: true }).webp({ quality: 45 }).toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function main() {
  const placeholders = {};
  const heroDir = path.join(PUBLIC_IMAGES, "hero");
  fs.mkdirSync(heroDir, { recursive: true });

  for (const item of HERO_SOURCES) {
    const meta = await sharp(item.src).metadata();
    const w = meta.width || 1024;
    const h = meta.height || 576;
    const cropW = Math.floor(w * (1 - item.cropRightFrac));
    const cropH = Math.floor(h * (1 - item.cropBottomFrac));

    const croppedBuf = await sharp(item.src)
      .extract({ left: 0, top: 0, width: cropW, height: cropH })
      .resize(1600, 900, { fit: "fill" })
      .toBuffer();

    await sharp(croppedBuf).png({ compressionLevel: 9 }).toFile(path.join(heroDir, `${item.name}.png`));
    await sharp(croppedBuf).webp({ quality: 88 }).toFile(path.join(heroDir, `${item.name}.webp`));
    await sharp(croppedBuf).avif({ quality: 74 }).toFile(path.join(heroDir, `${item.name}.avif`));

    placeholders[item.name] = {
      src: `/images/hero/${item.name}.webp`,
      avif: `/images/hero/${item.name}.avif`,
      png: `/images/hero/${item.name}.png`,
      width: 1600,
      height: 900,
      blurDataURL: await makeBlurDataUrl(croppedBuf),
    };
    console.log(`Processed hero: ${item.name} (${w}x${h} -> cropped ${cropW}x${cropH} -> 1600x900)`);
  }

  for (const asset of REMOTE_ASSETS) {
    const outBase = path.join(PUBLIC_IMAGES, asset.out);
    fs.mkdirSync(path.dirname(outBase), { recursive: true });
    try {
      const rawBuf = await downloadBuffer(asset.url);
      const webpBuf = await sharp(rawBuf)
        .resize({ width: asset.maxWidth, withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer();
      await fs.promises.writeFile(`${outBase}.webp`, webpBuf);

      const avifBuf = await sharp(rawBuf)
        .resize({ width: asset.maxWidth, withoutEnlargement: true })
        .avif({ quality: 72 })
        .toBuffer();
      await fs.promises.writeFile(`${outBase}.avif`, avifBuf);

      if (asset.keepPng) {
        const pngBuf = await sharp(rawBuf)
          .resize({ width: asset.maxWidth, withoutEnlargement: true })
          .png()
          .toBuffer();
        await fs.promises.writeFile(`${outBase}.png`, pngBuf);
      }

      const outMeta = await sharp(webpBuf).metadata();
      placeholders[asset.key] = {
        src: `/images/${asset.out}.${asset.keepPng ? "png" : "webp"}`,
        width: outMeta.width || asset.maxWidth,
        height: outMeta.height || Math.round(asset.maxWidth * 0.75),
        blurDataURL: await makeBlurDataUrl(webpBuf),
        available: true,
      };
      console.log(`Downloaded & optimized ${asset.key} -> /images/${asset.out} (${outMeta.width}x${outMeta.height})`);
    } catch (err) {
      console.warn(`Failed ${asset.key} (${asset.url}): ${err.message}`);
      placeholders[asset.key] = {
        src: "",
        width: 400,
        height: 300,
        blurDataURL: "",
        available: false,
      };
    }
  }

  const ATTACHED_CONCERNS = [
    {
      key: "concernAcne",
      out: "concerns/acne-and-acne-scars",
      src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1797061065163_1cb1f5c9.jpg",
    },
    {
      key: "concernPigmentation",
      out: "concerns/pigmentation-and-melasma",
      src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1797061065132_ddf093bb.jpg",
    },
    {
      key: "concernLaserHair",
      out: "concerns/laser-hair-reduction",
      src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1797061065111_6fd9deba.jpg",
    },
    {
      key: "concernHydrafacial",
      out: "concerns/hydrafacial",
      src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1797061065094_0c9371df.jpg",
    },
    {
      key: "concernHifu",
      out: "concerns/hifu",
      src: "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1797061065071_ff527b37.jpg",
    },
  ];

  for (const c of ATTACHED_CONCERNS) {
    if (!fs.existsSync(c.src)) continue;
    const outBase = path.join(PUBLIC_IMAGES, c.out);
    fs.mkdirSync(path.dirname(outBase), { recursive: true });
    const rawBuf = await fs.promises.readFile(c.src);
    const webpBuf = await sharp(rawBuf).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 88 }).toBuffer();
    await fs.promises.writeFile(`${outBase}.webp`, webpBuf);
    const avifBuf = await sharp(rawBuf).resize({ width: 1200, withoutEnlargement: true }).avif({ quality: 74 }).toBuffer();
    await fs.promises.writeFile(`${outBase}.avif`, avifBuf);
    const outMeta = await sharp(webpBuf).metadata();
    placeholders[c.key] = {
      src: `/images/${c.out}.webp`,
      width: outMeta.width || 1200,
      height: outMeta.height || 800,
      blurDataURL: await makeBlurDataUrl(webpBuf),
      available: true,
    };
    console.log(`Processed concern image ${c.key} -> /images/${c.out} (${outMeta.width}x${outMeta.height})`);
  }

  const ATTACHED_DOCTOR = "C:/Users/kiit/.gemini/antigravity/brain/bd470000-0a83-47f1-bf7d-ca7c14be4e7c/.user_uploaded/media_1797055778243_da968e4e.jpg";
  if (fs.existsSync(ATTACHED_DOCTOR)) {
    const docDir = path.join(PUBLIC_IMAGES, "doctors");
    fs.mkdirSync(docDir, { recursive: true });
    const rawBuf = await fs.promises.readFile(ATTACHED_DOCTOR);
    const webpBuf = await sharp(rawBuf).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 86 }).toBuffer();
    await fs.promises.writeFile(path.join(docDir, "dr-consultant-featured.webp"), webpBuf);
    const avifBuf = await sharp(rawBuf).resize({ width: 800, withoutEnlargement: true }).avif({ quality: 72 }).toBuffer();
    await fs.promises.writeFile(path.join(docDir, "dr-consultant-featured.avif"), avifBuf);
    const outMeta = await sharp(webpBuf).metadata();
    placeholders.docFeatured = {
      src: "/images/doctors/dr-consultant-featured.webp",
      width: outMeta.width || 800,
      height: outMeta.height || 1000,
      blurDataURL: await makeBlurDataUrl(webpBuf),
      available: true,
    };
    console.log(`Processed attached doctor portrait -> /images/doctors/dr-consultant-featured (${outMeta.width}x${outMeta.height})`);
  }

  const tsOut = `// Auto-generated by scripts/prepare-images.mjs\nexport interface ImageAssetMeta {\n  src: string;\n  avif?: string;\n  png?: string;\n  width: number;\n  height: number;\n  blurDataURL: string;\n  available?: boolean;\n}\n\nexport const IMAGE_ASSETS = ${JSON.stringify(placeholders, null, 2)} as const;\n`;
  fs.writeFileSync(path.join(ROOT, "src", "data", "imagePlaceholders.ts"), tsOut, "utf8");
  console.log("Updated src/data/imagePlaceholders.ts");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
