import sharp from "sharp";

import path from "node:path";

import { fileURLToPath } from "node:url";

import { mkdir, readdir, stat } from "node:fs/promises";

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, "..");

const sourceRoot = path.join(
  projectRoot,
  "assets-source",
  "images",
  "originals"
);

const outputRoot = path.join(projectRoot, "image-build");

const dishWidths = [400, 800, 1200];
const heroWidths = [960, 1920];

const totals = {
  original: 0,
  generated: 0,
  files: 0,
};

async function findImages(directory) {

  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  const images = [];

  for (const entry of entries) {

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      images.push(...await findImages(fullPath));
      continue;
    }

    if (/\.(jpg|jpeg|png)$/i.test(entry.name)) {
      images.push(fullPath);
    }

  }

  return images;

}

async function convertImage(inputPath, relativePath, widths) {

  const metadata = await sharp(inputPath).metadata();

  const originalStats = await stat(inputPath);

  const relativeFolder = path.dirname(relativePath);
  
  const imageName = path.parse(relativePath).name;

  const outputFolder = path.join(
    outputRoot,
    relativeFolder === "." ? "" : relativeFolder
  );

  await mkdir(outputFolder, { recursive: true });

  console.log(`\nProcessing: ${relativePath}`);
  console.log(`Original: ${metadata.width}x${metadata.height}`);
  console.log(
    `Original size: ${(originalStats.size / 1024).toFixed(2)} KB`
  );

  totals.original += originalStats.size;

  for (const width of widths) {
    for (const format of ["avif", "webp"]) {
      const outputPath = path.join(
        outputFolder,
        `${imageName}-${width}.${format}`
      );

      let pipeline = sharp(inputPath)
        .rotate()
        .resize({
          width,
          withoutEnlargement: true,
        });

      if (format === "avif") {
        pipeline = pipeline.avif({
          quality: 60,
          effort: 6,
        });
      } else {
        pipeline = pipeline.webp({
          quality: 80,
          effort: 5,
        });
      }

      await pipeline.toFile(outputPath);

      const outputStats = await stat(outputPath);

      totals.generated += outputStats.size;
      totals.files += 1;

      console.log(
        `${format.toUpperCase()} ${width}px: ` +
        `${(outputStats.size / 1024).toFixed(2)} KB`
      );
    }
  }
}

async function main() {
  console.log("Starting full image optimization...\n");

  const allImages = await findImages(sourceRoot);

  const coverPath = path.join(sourceRoot, "cover.png");

  const coverImages = allImages.filter(
    (image) => path.basename(image).toLowerCase() === "cover.png"
  );

  const dishImages = allImages.filter(
    (image) => path.basename(image).toLowerCase() !== "cover.png"
  );

  if (coverImages.length !== 1) {
    throw new Error(
      `Expected one cover.png, found ${coverImages.length}`
    );
  }

  console.log(`Found ${dishImages.length} dish images.`);

  for (const imagePath of dishImages) {
    const relativePath = path.relative(sourceRoot, imagePath);

    await convertImage(
      imagePath,
      relativePath,
      dishWidths
    );
  }

  await convertImage(
    coverPath,
    "hero/cover.png",
    heroWidths
  );

  const savedBytes = totals.original - totals.generated;

  console.log("\n========== SUMMARY ==========");
  console.log(`Original images: ${dishImages.length + 1}`);
  console.log(`Generated files: ${totals.files}`);
  console.log(
    `Original total: ${(totals.original / 1024 / 1024).toFixed(2)} MB`
  );
  console.log(
    `Generated total: ${(totals.generated / 1024 / 1024).toFixed(2)} MB`
  );

  if (savedBytes > 0) {
    console.log(
      `Size reduction: ${((savedBytes / totals.original) * 100).toFixed(2)}%`
    );
  }

  console.log(`\nResults saved in: ${outputRoot}`);
  console.log("Optimization completed successfully!");
}

main().catch((error) => {
  console.error("\nImage optimization failed:", error);
  process.exitCode = 1;
});
