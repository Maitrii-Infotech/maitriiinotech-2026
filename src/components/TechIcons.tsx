// Flat-color tech-stack badge icons — ported/adapted from maitriiinfotech-main,
// gradients (<defs> url() refs) stripped to solid fills since the same icon
// can render multiple times on one page (duplicate SVG ids would collide).
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const ReactIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="3.5" fill="#61DAFB" />
    <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.5" />
    <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 16 16)" />
    <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 16 16)" />
  </svg>
);

export const NextJSIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#000" />
    <path d="M13 10v12l8-6-8-6z" fill="#fff" />
    <rect x="20" y="10" width="1.6" height="12" fill="#fff" opacity="0.7" />
  </svg>
);

export const NodeIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 2L4 9v14l12 7 12-7V9L16 2z" fill="#339933" />
    <path d="M16 10v12l8-4.5V14.5L16 10z" fill="#fff" fillOpacity="0.3" />
    <text x="16" y="20" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">N</text>
  </svg>
);

export const TypeScriptIcon = (props: IconProps) => (
  <svg viewBox="0 0 256 256" {...props}>
    <rect width="256" height="256" fill="#3178C6" />
    <path
      fill="#FFFFFF"
      d="M145.9 199.1v-22.4c8.4 4.3 16.5 6.4 24.3 6.4 9.4 0 14.1-3.1 14.1-9.3 0-2.8-1.1-5.1-3.2-6.9-2.2-1.8-7.3-4.4-15.3-7.9-16.3-6.9-24.5-16.6-24.5-29 0-10.1 3.8-18.2 11.4-24.3 7.6-6.1 17.6-9.1 30-9.1 8.4 0 16.5 1.3 24.3 3.8v21.1c-7.8-4.1-15.5-6.2-23-6.2-4.3 0-7.6.8-10 2.4-2.4 1.6-3.6 3.7-3.6 6.4 0 2.7 1 4.9 3.1 6.6 2.1 1.7 6.6 4 13.6 6.8 11.4 4.8 19.3 9.8 23.6 15 4.3 5.2 6.5 11.4 6.5 18.7 0 10.5-3.9 18.8-11.6 25-7.7 6.2-18.3 9.3-31.7 9.3-9.6 0-18.7-1.7-27.2-5.1z"
    />
    <path fill="#FFFFFF" d="M111.7 98.4v20.4H78.9V200H52.7v-81.2H20V98.4z" />
  </svg>
);

export const MongoDBIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 2c-.5 2-1 3-2 4-2 2-4 5-4 10 0 6 4 12 6 14v2h.5L17 30v-2c2-2 6-8 6-14 0-5-2-8-4-10-1-1-1.5-2-2-4l-.5-.5-.5.5z" fill="#00ED64" />
    <path d="M16.5 30v-2c2-2 6-8 6-14 0-5-2-8-4-10-.5-.5-.8-1-1-1.5v26.5l-.5 1h.5z" fill="#00884A" />
  </svg>
);

export const PostgreSQLIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <ellipse cx="16" cy="10" rx="10" ry="6" fill="#336791" />
    <path d="M6 10v12c0 3.3 4.5 6 10 6s10-2.7 10-6V10" stroke="#336791" strokeWidth="2" />
    <ellipse cx="16" cy="22" rx="10" ry="6" fill="#336791" />
    <text x="16" y="18" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">P</text>
  </svg>
);

export const PythonIcon = (props: IconProps) => (
  <svg viewBox="0 0 256 255" {...props}>
    <path
      fill="#387EB8"
      d="M126.916 0c-64.08 0-60.07 27.78-60.07 27.78l.07 28.78h61.14v8.64H42.6S0 60.11 0 127.09c0 66.98 37.4 64.6 37.4 64.6h22.32v-31.36s-1.2-37.4 36.84-37.4h63.28s35.52.57 35.52-34.48V34.48S200.67 0 126.92 0z"
    />
    <path
      fill="#FFC331"
      d="M129.08 255c64.08 0 60.07-27.78 60.07-27.78l-.07-28.78h-61.14v-8.64h85.46S256 194.89 256 127.91c0-66.98-37.4-64.6-37.4-64.6h-22.32v31.36s1.2 37.4-36.84 37.4h-63.28s-35.52-.57-35.52 34.48v53.97S55.33 255 129.08 255z"
    />
    <circle cx="92.6" cy="41.6" r="7.6" fill="#FFF" />
    <circle cx="163.4" cy="213.4" r="7.6" fill="#FFF" />
  </svg>
);

export const ZapierIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#FF4A00" />
    <path d="M18 6l-9 12h6l-3 8 9-12h-6l3-8z" fill="#fff" />
  </svg>
);

export const PowerAutomateIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#0066FF" />
    <path d="M20 9l-9 10h6l-3 9 9-10h-6l3-9z" fill="#fff" />
  </svg>
);

export const TensorFlowIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 2l12 7v14l-12 7-12-7V9l12-7z" fill="#FF6F00" />
    <path d="M16 10v12l8-4.5V14.5L16 10z" fill="#FF9800" />
    <path d="M16 10L8 14.5V19.5L16 15V10z" fill="white" fillOpacity="0.3" />
  </svg>
);

export const PyTorchIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 2c-7.7 0-14 6.3-14 14s6.3 14 14 14 14-6.3 14-14S23.7 2 16 2z" fill="#EE4C2C" />
    <circle cx="20" cy="10" r="2" fill="white" />
    <path d="M16 8c-4.4 0-8 3.6-8 8s3.6 8 8 8c2 0 4-.8 5.5-2" stroke="white" strokeWidth="2" fill="none" />
  </svg>
);

export const OpenAIIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#10A37F" />
    <path d="M16 8c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" stroke="white" strokeWidth="1.5" />
    <path d="M16 11v5l3.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="16" r="2" fill="white" />
  </svg>
);

export const ScikitIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#F7931E" />
    <circle cx="10" cy="12" r="3" fill="#3499CD" />
    <circle cx="22" cy="12" r="3" fill="#3499CD" />
    <circle cx="16" cy="22" r="3" fill="#3499CD" />
    <path d="M10 12l6 10M22 12l-6 10" stroke="#3499CD" strokeWidth="2" />
  </svg>
);

export const AWSIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 4c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12S22.6 4 16 4z" fill="#232F3E" />
    <path d="M9 17l2-6h1l2 6h-1l-.5-1.5h-2L10 17H9zm1.8-2.5h1.4l-.7-2.2-.7 2.2z" fill="#FF9900" />
    <path d="M15 11h1l1 4 1-4h1l-1.5 6h-1L15 11z" fill="#FF9900" />
    <path d="M20 17v-6h1v6h-1z" fill="#FF9900" />
    <path d="M22 14c0-.8.6-1.5 1.5-1.5.5 0 1 .2 1.2.5l-.5.5c-.2-.2-.4-.3-.7-.3-.5 0-.8.4-.8.8s.3.8.8.8c.3 0 .5-.1.7-.3l.5.5c-.2.3-.7.5-1.2.5-.9 0-1.5-.7-1.5-1.5z" fill="#FF9900" />
  </svg>
);

export const UMLIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect x="4" y="4" width="10" height="7" rx="1.5" fill="#5D576B" />
    <rect x="18" y="4" width="10" height="7" rx="1.5" fill="#5D576B" />
    <rect x="11" y="21" width="10" height="7" rx="1.5" fill="#5D576B" />
    <path d="M9 11v6h14v-6M16 17v4" stroke="#5D576B" strokeWidth="1.5" fill="none" />
  </svg>
);

export const MicroservicesIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="8" r="4" fill="#5D576B" />
    <circle cx="7" cy="24" r="4" fill="#5D576B" />
    <circle cx="25" cy="24" r="4" fill="#5D576B" />
    <path d="M16 12l-9 8M16 12l9 8" stroke="#5D576B" strokeWidth="1.5" />
  </svg>
);

export const RESTAPIIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect x="4" y="4" width="24" height="24" rx="4" fill="#6366F1" />
    <path d="M8 12h16M8 16h12M8 20h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const GraphQLIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 4l10 6v12l-10 6-10-6V10l10-6z" stroke="#E10098" strokeWidth="2" />
    <circle cx="16" cy="4" r="2" fill="#E10098" />
    <circle cx="26" cy="10" r="2" fill="#E10098" />
    <circle cx="26" cy="22" r="2" fill="#E10098" />
    <circle cx="16" cy="28" r="2" fill="#E10098" />
    <circle cx="6" cy="22" r="2" fill="#E10098" />
    <circle cx="6" cy="10" r="2" fill="#E10098" />
    <circle cx="16" cy="16" r="3" fill="#E10098" />
  </svg>
);

export const DockerIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M28 14c-.5-.4-1.5-.6-2.4-.4-.2-1.3-1-2.3-2-3l-.4-.3-.3.4c-.4.5-.6 1.1-.7 1.7 0 .6.1 1.2.4 1.7-1 .5-2.5.6-3.6.6H2v.5c0 2.5 1 5 2.8 6.5 1.7 1.4 4 2.1 6.7 2.1 5.5 0 10-2.3 12.5-7.3 1 0 2.4.1 3.3-1l.2-.4-.5-.1z" fill="#2496ED" />
    <rect x="6" y="10" width="3" height="3" fill="#2496ED" />
    <rect x="10" y="10" width="3" height="3" fill="#2496ED" />
    <rect x="14" y="10" width="3" height="3" fill="#2496ED" />
    <rect x="10" y="6" width="3" height="3" fill="#2496ED" />
    <rect x="14" y="6" width="3" height="3" fill="#2496ED" />
    <rect x="18" y="10" width="3" height="3" fill="#2496ED" />
  </svg>
);

export const ReactNativeIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="3" fill="#61DAFB" />
    <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" />
    <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 16 16)" />
    <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 16 16)" />
  </svg>
);

export const FlutterIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M18 2L6 14l4 4L26 2h-8z" fill="#42A5F5" />
    <path d="M18 16l-4 4 4 4 8-8h-8z" fill="#42A5F5" />
    <path d="M14 20l4-4H10l4 4z" fill="#0D47A1" />
    <path d="M18 24l-4-4 4-4h8l-8 8z" fill="#42A5F5" />
  </svg>
);

export const KotlinIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M4 28V4h24L16 16l12 12H4z" fill="#7F52FF" />
  </svg>
);

export const SwiftIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M28 22c1-4-1-9-5-13 3 4 3 8 2 10-4-3-12-10-12-10 6 5 10 7 12 8-6-2-14-8-14-8 4 4 8 7 11 9-6-1-11-4-11-4 8 5 16 6 16 6-3 3-9 4-14 3 10 4 18-1 15-1z" fill="#F05138" />
  </svg>
);

export const FirebaseIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M6 26L8 6l6 10-8 10z" fill="#FFA000" />
    <path d="M16 10L8 6l8 20 10-16h-10z" fill="#F57C00" />
    <path d="M16 26H6l10-16 10 6-10 10z" fill="#FFCA28" />
  </svg>
);

export const LangChainIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#1C3C3C" />
    <circle cx="10" cy="12" r="3" stroke="#1FE1A8" strokeWidth="1.5" />
    <circle cx="22" cy="12" r="3" stroke="#1FE1A8" strokeWidth="1.5" />
    <circle cx="16" cy="22" r="3" stroke="#1FE1A8" strokeWidth="1.5" />
    <path d="M12 14l2 5M20 14l-2 5" stroke="#1FE1A8" strokeWidth="1.5" />
  </svg>
);

export const HuggingFaceIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="16" cy="16" r="14" fill="#FFD21E" />
    <circle cx="11" cy="14" r="3" fill="#1A1A1A" />
    <circle cx="21" cy="14" r="3" fill="#1A1A1A" />
    <circle cx="12" cy="13" r="1" fill="white" />
    <circle cx="22" cy="13" r="1" fill="white" />
    <path d="M10 20c0 3 2.7 5 6 5s6-2 6-5" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" fill="none" />
    <ellipse cx="8" cy="18" rx="2" ry="3" fill="#FF6B6B" />
    <ellipse cx="24" cy="18" rx="2" ry="3" fill="#FF6B6B" />
  </svg>
);

export const VectorDBIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <ellipse cx="16" cy="8" rx="10" ry="4" fill="#7C3AED" />
    <path d="M6 8v16c0 2.2 4.5 4 10 4s10-1.8 10-4V8" stroke="#7C3AED" strokeWidth="2" />
    <circle cx="11" cy="16" r="1.4" fill="white" />
    <circle cx="21" cy="16" r="1.4" fill="white" />
    <circle cx="16" cy="21" r="1.4" fill="white" />
    <path d="M11 16l5 5M21 16l-5 5" stroke="white" strokeWidth="1" />
  </svg>
);

export const ShopifyIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M22 8l-2-.3-1.6-1.6c-.2-.2-.5-.2-.8-.1l-1.1.3c-.6-1.6-1.6-2.6-2.8-2.6-.3 0-.6.1-.9.2C12.4 3 12 3 11.6 3 9 3 7.7 6.2 7.3 8.4L5 9.1c-.7.2-.7.2-.8.9L2 26.4 22 30l4-1V8.2c0-.1 0-.2-.1-.2h.1z" fill="#95BF47" />
    <path d="M18.4 6.3l-1.1.3c-.6-1.6-1.6-2.6-2.8-2.6-.1 0-.2 0-.3.1.9 1.1 1.3 2.6 1.5 4.1l2.7-.8V6.3z" fill="#5E8E3E" />
    <path d="M15 12l-.9 3.4s-1-.5-2.2-.4c-1.7.1-1.7 1.2-1.7 1.4.1 1.5 4 1.8 4.2 5.3.2 2.7-1.4 4.6-3.7 4.7-2.8.2-4.3-1.5-4.3-1.5l.6-2.5s1.6 1.2 2.8 1.1c.8-.1 1.1-.7 1.1-1.2-.1-1.9-3.3-1.8-3.5-5-.2-2.6 1.6-5.3 5.4-5.5 1.4-.1 2.2.2 2.2.2z" fill="#fff" />
  </svg>
);

export const LiquidIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 3c-1 3-8 11-8 17a8 8 0 0 0 16 0c0-6-7-14-8-17z" fill="#00A0DC" />
    <path d="M11 22a5 5 0 0 0 5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const JavaScriptIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect x="2" y="2" width="28" height="28" rx="2" fill="#F7DF1E" />
    <path d="M9 24l2-1.2c.4.7.8 1.3 1.6 1.3.8 0 1.4-.3 1.4-1.5v-8h2.5v8c0 2.5-1.5 3.6-3.6 3.6-2 0-3.1-1-3.9-2.2z" fill="#323330" />
    <path d="M19 23.8l2-1.1c.5.9 1.2 1.5 2.4 1.5 1 0 1.6-.5 1.6-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.4-4.1 3.4-2.3 0-3.8-1.1-4.5-2.6z" fill="#323330" />
  </svg>
);

export const FigmaIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <circle cx="11" cy="8" r="4" fill="#F24E1E" />
    <circle cx="21" cy="8" r="4" fill="#FF7262" />
    <circle cx="11" cy="16" r="4" fill="#A259FF" />
    <circle cx="21" cy="16" r="4" fill="#1ABCFE" />
    <circle cx="11" cy="24" r="4" fill="#0ACF83" />
  </svg>
);

export const AdobeXDIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect x="4" y="4" width="24" height="24" rx="4" fill="#470137" />
    <path d="M10 10l4 6-4 6h3l2.5-4 2.5 4h3l-4-6 4-6h-3l-2.5 4-2.5-4h-3z" fill="#FF61F6" />
  </svg>
);

export const SketchIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <path d="M16 4L6 10l10 18 10-18L16 4z" fill="#FDB300" />
    <path d="M6 10h20l-10 18L6 10z" fill="#EA6C00" />
    <path d="M16 4l-6 6h12l-6-6z" fill="#FDAD00" />
  </svg>
);

export const InVisionIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect x="4" y="4" width="24" height="24" rx="4" fill="#FF3366" />
    <circle cx="12" cy="10" r="2" fill="white" />
    <path d="M10 14h4v10h-4V14z" fill="white" />
    <path d="M16 14h4l2 10h-4l-2-10z" fill="white" />
  </svg>
);

export const ZeplinIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect x="4" y="4" width="24" height="24" rx="4" fill="#FDBD39" />
    <path d="M8 16l8-8 8 8-8 8-8-8z" fill="#F27A1A" />
    <circle cx="16" cy="16" r="3" fill="white" />
  </svg>
);

export const techIconMap: Record<string, (props: IconProps) => React.JSX.Element> = {
  React: ReactIcon,
  "Next.js": NextJSIcon,
  "Node.js": NodeIcon,
  TypeScript: TypeScriptIcon,
  MongoDB: MongoDBIcon,
  PostgreSQL: PostgreSQLIcon,
  Python: PythonIcon,
  Zapier: ZapierIcon,
  "Power Automate": PowerAutomateIcon,
  TensorFlow: TensorFlowIcon,
  PyTorch: PyTorchIcon,
  OpenAI: OpenAIIcon,
  "Scikit-learn": ScikitIcon,
  AWS: AWSIcon,
  UML: UMLIcon,
  Microservices: MicroservicesIcon,
  "REST APIs": RESTAPIIcon,
  GraphQL: GraphQLIcon,
  Docker: DockerIcon,
  "React Native": ReactNativeIcon,
  Flutter: FlutterIcon,
  Kotlin: KotlinIcon,
  Swift: SwiftIcon,
  Firebase: FirebaseIcon,
  LangChain: LangChainIcon,
  "Hugging Face": HuggingFaceIcon,
  "Vector Databases": VectorDBIcon,
  Shopify: ShopifyIcon,
  Liquid: LiquidIcon,
  JavaScript: JavaScriptIcon,
  "Shopify APIs": ShopifyIcon,
  Figma: FigmaIcon,
  "Adobe XD": AdobeXDIcon,
  Sketch: SketchIcon,
  InVision: InVisionIcon,
  Zeplin: ZeplinIcon,
};
