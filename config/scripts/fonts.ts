import chalk from 'chalk';
import { readdirSync, statSync, readFileSync, writeFileSync } from "fs";
import { resolve, join, basename, extname, dirname, relative } from "path";
import ttf2woff from "ttf2woff";
import ttf2woff2 from "ttf2woff2";

const fontsDir = resolve(__dirname, "../../public/fonts");

function findFontFiles(dir: string): string[] {
  let results: string[] = [];
  const files = readdirSync(dir);

  files.forEach((file) => {
    const fullPath = join(dir, file);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      results = results.concat(findFontFiles(fullPath));
    } else if (/\.(ttf|otf)$/i.test(file)) {
      results.push(fullPath);
    }
  });

  return results;
}

findFontFiles(fontsDir).forEach((fontPath) => {
  try {
    const input = readFileSync(fontPath);
    const baseName = basename(fontPath, extname(fontPath));
    const dirPath = dirname(fontPath);

    // Конвертация в WOFF2
    const woff2 = ttf2woff2(input);
    const woff2Path = join(dirPath, `${baseName}.woff2`);
    writeFileSync(woff2Path, woff2);

    // Конвертация в WOFF
    const woff = new Uint8Array(ttf2woff(input).buffer);
    const woffPath = join(dirPath, `${baseName}.woff`);
    writeFileSync(woffPath, Buffer.from(woff));

    // Красивый вывод с использованием chalk
    const relativeFontPath = relative(fontsDir, fontPath);
    const relativeWoff2Path = relative(fontsDir, woff2Path);
    const relativeWoffPath = relative(fontsDir, woffPath);
    
    console.log(chalk.green.bold("\n✅ Converted font:"));
    console.log(chalk.cyan(`  Source:    ${relativeFontPath}`));
    console.log(chalk.green("  Output:"));
    console.log(`    - ${chalk.yellow(relativeWoff2Path)}`);
    console.log(`    - ${chalk.magenta(relativeWoffPath)}`);

  } catch (error) {
    console.error(chalk.red(`\n❌ Error converting font ${fontPath}:`), error);
  }
});