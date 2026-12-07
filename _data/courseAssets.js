const fs = require("fs");
const path = require("path");

module.exports = function () {
  const rootDir = path.resolve(__dirname, "..");
  const docsDir = path.join(rootDir, "assets", "docs");
  const coursesImgDir = path.join(rootDir, "assets", "images", "courses");

  const pdfs = {};
  if (fs.existsSync(docsDir)) {
    for (const file of fs.readdirSync(docsDir)) {
      if (file.toLowerCase().endsWith(".pdf")) {
        pdfs[`/assets/docs/${file}`] = true;
      }
    }
  }

  const images = {};
  if (fs.existsSync(coursesImgDir)) {
    const files = fs.readdirSync(coursesImgDir);
    const bySlug = {};
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (ext === ".webp" || ext === ".jpg" || ext === ".jpeg") {
        const slug = path.basename(file, ext);
        if (!bySlug[slug]) bySlug[slug] = {};
        bySlug[slug][ext] = `/assets/images/courses/${file}`;
      }
    }
    for (const [slug, variants] of Object.entries(bySlug)) {
      images[slug] = variants[".webp"] || variants[".jpg"] || variants[".jpeg"];
    }
  }

  return { pdfs, images };
};
