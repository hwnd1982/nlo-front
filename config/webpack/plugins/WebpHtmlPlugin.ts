import { Compiler, WebpackPluginInstance } from 'webpack';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import * as cheerio from 'cheerio';

export class WebpHtmlPlugin implements WebpackPluginInstance {
  apply(compiler: Compiler) {
    compiler.hooks.compilation.tap('WebpHtmlPlugin', (compilation) => {
      HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tapAsync(
        'WebpHtmlPlugin',
        (data, cb) => {
          const $ = cheerio.load(data.html, { decodeEntities: false });
          
          $('img').each(function() {
            const $img = $(this);
            const src = $img.attr('src') || $img.attr('data-src');
            if (!src) return;

            const originalSrc = src.replace(/(\.\w+)$/, '.original$1');
            const webpSrc = src.replace(/(\.\w+)$/, '.webp');

            // Обновляем атрибуты img
            if ($img.attr('src')) {
              $img.attr('src', originalSrc);
            }
            if ($img.attr('data-src')) {
              $img.attr('data-src', originalSrc);
            }

            // Создаем source с data-srcset
            const $source = $('<source>').attr({
              'data-srcset': webpSrc,
              type: 'image/webp'
            });

            if ($img.parent('picture').length) {
              $img.before($source);
            } else {
              $img.wrap('<picture></picture>');
              $img.before($source);
            }
          });

          data.html = $.html();
          cb(null, data);
        }
      );
    });
  }
}
