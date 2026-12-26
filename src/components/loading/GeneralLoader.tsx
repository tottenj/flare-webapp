import SVGLogo from '../flare/svglogo/SVGLogo';

export default function GeneralLoader({ size, color }: { size?: string; color?: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <SVGLogo size={size} color={color} spin={true} />
    </div>
  );
}
