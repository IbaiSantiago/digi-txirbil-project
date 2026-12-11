import { ProtectedModulePlaceholder } from "@/components/protected-module-placeholder";
import { Factory } from "lucide-react";

export default function PlantProductionPage() {
  return (
    <ProtectedModulePlaceholder
      title="Partes e incidencias"
      description="Registro de la producción por máquina y turno, y seguimiento de incidencias."
      icon={Factory}
    />
  );
}
