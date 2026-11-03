import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-8 py-32">
      <SectionHeader
        as="h1"
        badge="404"
        title="Page not found"
        description="The page you are looking for does not exist."
      />
      <ButtonLink href="/">Back to home</ButtonLink>
    </Container>
  );
}
