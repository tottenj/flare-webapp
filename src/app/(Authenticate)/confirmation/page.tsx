import LinkButton from '@/components/buttons/linkButton/LinkButton';
import FlareLogo from '@/components/flare/configurableLogo/ConfigurableLogo';
import HeroCard from '@/components/ui/HeroCard/HeroCard';

export default function Confirmation() {
  return (
    <HeroCard className="mx-auto mt-8 w-full max-w-lg text-center">
      <HeroCard.Content className="flex flex-col items-center gap-8 p-8 sm:p-12">
        <FlareLogo size={150} showWordmark={false} />

        <div className="flex flex-col gap-3">
          <h1 className="font-heading text-3xl font-bold">Check Your Email!</h1>

          <p className="text-muted">
            Thanks for signing up! We've sent you a verification link. Please check your inbox to
            activate your account.
          </p>
        </div>

        <LinkButton href="/signin">Go to Login</LinkButton>
      </HeroCard.Content>
    </HeroCard>
  );
}
