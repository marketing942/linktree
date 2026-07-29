// Mapa entre a coluna "Ícone" do Notion e o ícone renderizado.
//
// Chave desconhecida cai em `link` — um valor novo digitado no Notion nunca
// derruba a página, só perde o ícone específico.
//
// WhatsApp, Instagram e YouTube vêm de `social-icons.tsx`: a partir da v1 o
// lucide não distribui mais marcas de terceiros, e um "balão de mensagem"
// genérico no lugar do WhatsApp custa clique.

import {
  CalendarDays,
  Download,
  FileText,
  GraduationCap,
  Link as LinkIcon,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Star,
  Target,
  Users,
} from "lucide-react";
import { socialIcons } from "@/components/ui/social-icons";
import type { IconKey } from "@/types/bio";

const ICONS: Record<IconKey, React.ComponentType<{ className?: string }>> = {
  link: LinkIcon,
  whatsapp: socialIcons.whatsapp,
  instagram: socialIcons.instagram,
  youtube: socialIcons.youtube,
  loja: ShoppingBag,
  curso: GraduationCap,
  download: Download,
  calendario: CalendarDays,
  mapa: MapPin,
  estrela: Star,
  alvo: Target,
  escudo: ShieldCheck,
  documento: FileText,
  usuarios: Users,
};

type BioIconProps = {
  name: IconKey;
  className?: string;
};

export default function BioIcon({ name, className }: BioIconProps) {
  const Icon = ICONS[name] ?? ICONS.link;
  return <Icon className={className} />;
}
