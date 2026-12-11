import { ProtectedModulePlaceholder } from "@/components/protected-module-placeholder";
import { ShieldCheck } from "lucide-react";

export default function QualityPage() {
  return (
    <ProtectedModulePlaceholder
      title="Calidad"
      description="Espacio de consulta para inspecciones, controles y no conformidades."
      icon={ShieldCheck}
    />
  );
}
