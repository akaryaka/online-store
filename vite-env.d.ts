/// <reference types="vite-plugin-svgr/client" />
// declare module "*.svg?react" {
//   import { FC, SVGProps } from "react";
//   const ReactComponent: FC<SVGProps<SVGSVGElement>>;
//   export default ReactComponent;
// }

// Если вы также импортируете обычные SVG как URL (без ?react), добавьте и это:
// declare module "*.svg" {
// const content: string;
// export default content;
// }
// declare module "*.svg?react" {
//   import { FC, SVGProps } from "react";
//   const ReactComponent: FC<SVGProps<SVGSVGElement>>;
//   export default ReactComponent;
// }

// // Если вы также импортируете обычные SVG как URL (без ?react), добавьте и это:
// declare module "*.svg" {
//   const content: string;
//   export default content;
// }
