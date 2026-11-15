import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { getSubscribeUrl } from "@/data/pratika";

// Botão de assinatura da Pratika, para uso sobre fundo verde profundo.
// Com link válido em src/data/pratika.ts: botão que leva ao endereço.
// Sem link: aviso "Assinatura em breve", sem botão e sem endereço fictício.
export function SubscribeButton() {
  const url = getSubscribeUrl();

  if (url) {
    return (
      <ButtonLink href={url} variant="light" size="lg">
        Assinar a Pratika
      </ButtonLink>
    );
  }

  return (
    <Badge tone="dark" className="px-5 py-3 text-sm">
      Assinatura em breve
    </Badge>
  );
}
