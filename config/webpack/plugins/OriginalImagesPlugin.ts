import { Compiler, WebpackPluginInstance } from 'webpack';
import fs from 'fs';
import path from 'path';

export class OriginalImagesPlugin implements WebpackPluginInstance {
  constructor(private readonly options: { isDev: boolean }) {}

  apply(compiler: Compiler) {
    if (this.options.isDev) return;

    compiler.hooks.afterEmit.tap('OriginalImagesPlugin', (compilation) => {
      const outputPath = compiler.options.output?.path;
      if (!outputPath) return;

      const imagesPath = path.join(outputPath.toString(), 'assets/images');
      if (!fs.existsSync(imagesPath)) return;

      fs.readdirSync(imagesPath).forEach(file => {
        if (/\.(png|jpe?g|gif)$/i.test(file)) {
          const originalPath = path.join(imagesPath, file);
          const newPath = path.join(imagesPath, file.replace(/(\.\w+)$/, '.original$1'));
          fs.renameSync(originalPath, newPath);
        }
      });
    });
  }
}
