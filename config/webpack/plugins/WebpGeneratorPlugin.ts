import { Compiler, WebpackPluginInstance } from "webpack";
import sharp from "sharp";
import path from "path";
import { glob } from "glob";

export class WebpGeneratorPlugin implements WebpackPluginInstance {
  constructor(private readonly options: { isDev: boolean }) {}

  async apply(compiler: Compiler) {
    if (this.options.isDev) return;

    compiler.hooks.afterEmit.tapPromise("WebpGeneratorPlugin", async (compilation) => {
      const outputPath = compilation.outputOptions.path;
      if (!outputPath) return;

      const imageFiles = await glob("assets/images/**/*.{png,jpg,jpeg,gif}", {
        cwd: outputPath,
        absolute: true,
        nodir: true,
      });

      await Promise.all(
        imageFiles.map(async (filePath) => {
          try {
            const webpPath = filePath.replace(/\.(png|jpe?g|gif)$/i, ".webp");
            await sharp(filePath).webp({ quality: 85 }).toFile(webpPath);
            console.log(`Generated WebP: ${path.relative(outputPath, webpPath)}`);
          } catch (error) {
            console.error(`Error generating WebP for ${filePath}:`, error);
          }
        })
      );
    });
  }
}
