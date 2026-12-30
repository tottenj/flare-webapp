import LinkButton from '@/components/buttons/linkButton/LinkButton';
import PageContainer from '@/components/layout/PageContainer';
import PageHeading from '@/components/ui/PageHeading/PageHeading';

export default function NotFound() {
  return (
    <PageContainer>
      <div className="flex flex-col items-start gap-6 py-12">
        <PageHeading subText="It may have been removed, or it isn't public.">
          Event not found
        </PageHeading>
        <LinkButton href="/">All events</LinkButton>
      </div>
    </PageContainer>
  );
}
