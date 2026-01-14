import type { Plugin } from "vite";

export interface PluginReactGrabOptions {
  /**
   * react-grab 版本号
   * @default '0.0.88'
   */
  version?: string;
  /**
   * 是否追加到 body 底部，false 表示插入到 head 中
   * @default false
   */
  append?: boolean;
}

export const pluginReactGrab = (options?: PluginReactGrabOptions): Plugin => {
  const version = options?.version || "0.0.88";
  const append = options?.append ?? false;

  return {
    name: "vite-plugin-react-grab",
    // 只在开发环境下应用
    apply: "serve",
    transformIndexHtml() {
      return [
        {
          tag: "script",
          attrs: {
            src: `https://unpkg.com/react-grab@${version}/dist/index.global.js`,
          },
          injectTo: append ? "body" : "head",
        },
      ];
    },
  };
};

export default pluginReactGrab;

