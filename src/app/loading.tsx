import SVGLogo from '@/components/flare/svglogo/SVGLogo';

export default function loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <SVGLogo color={'#fff'} size={150} spin={true} />
    </div>
  );
}
