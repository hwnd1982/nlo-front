import { Compiler, WebpackPluginInstance } from "webpack";
import HtmlWebpackPlugin from "html-webpack-plugin";
import * as cheerio from "cheerio";

export class WebpHtmlPlugin implements WebpackPluginInstance {
  constructor(private readonly options: { isDev: boolean }) {}

  apply(compiler: Compiler) {
    if (this.options.isDev) return;
    
    compiler.hooks.compilation.tap("WebpHtmlPlugin", (compilation) => {
      HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tapAsync("WebpHtmlPlugin", (data, cb) => {
        const $ = cheerio.load(data.html, { decodeEntities: false });

        // Обрабатываем все изображения
        $("img").each((_, imgElement) => {
          const $img = $(imgElement);
          const src = $img.attr("src") || $img.attr("data-src");
          if (!src) return;

          if (src.endsWith(".webp")) return;

          const webpSrc = src.replace(/\.(png|jpe?g|gif)$/i, ".webp");
          const $picture = $img.closest("picture");
          let webpExists = false;

          if ($picture.length) {
            $picture.find("source").each((_, sourceElement) => {
              const $source = $(sourceElement);
              const srcset = $source.attr("srcset") || $source.attr("data-srcset");
              if (srcset && srcset.includes(webpSrc)) {
                webpExists = true;
                return false; // break loop
              }
            });
          }

          if (webpExists) return;

          const $source = $("<source>").attr({
            "data-srcset": webpSrc,
            type: "image/webp",
          });

          if ($picture.length) {
            $img.before($source);
          } else {
            $img.wrap("<picture></picture>");
            $img.before($source);
          }
        });

        // Обрабатываем существующие source
        $("source").each((_, sourceElement) => {
          const $source = $(sourceElement);
          const srcset = $source.attr("srcset") || $source.attr("data-srcset");
          if (!srcset) return;

          if (srcset.includes(".webp")) return;

          const webpSrcset = srcset
            .split(", ")
            .map((source) => {
              const [url, density] = source.trim().split(" ");
              return url.replace(/\.(png|jpe?g|gif)$/i, ".webp") + (density ? ` ${density}` : "");
            })
            .join(", ");

          const $webpSource = $("<source>");

          // Копируем все атрибуты через API Cheerio
          const attributesToCopy = ["media", "sizes", "class", "id", "data-*", "style", "title", "lang"];

          attributesToCopy.forEach((attr) => {
            const value = $source.attr(attr);
            if (value) $webpSource.attr(attr, value);
          });

          // Копируем все data-атрибуты
          if ("attribs" in $source[0] && typeof $source[0].attribs === "object" && $source[0].attribs !== null) {
            Object.keys($source[0].attribs || {})
              .filter((attr) => attr.startsWith("data-") && attr !== "data-srcset")
              .forEach((attr) => {
                const value = $source.attr(attr);
                if (value) $webpSource.attr(attr, value);
              });
          }

          $webpSource.attr("data-srcset", webpSrcset);
          $webpSource.attr("type", "image/webp");

          $source.before($webpSource);
        });

        data.html = $.html();
        cb(null, data);
      });
    });
  }
}
