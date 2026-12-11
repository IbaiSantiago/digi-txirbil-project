import { ProtectedModulePlaceholder } from "@/components/protected-module-placeholder";
import { MessageCircleQuestion } from "lucide-react";

export default function PlantAssistantPage() {
  return (
    <ProtectedModulePlaceholder
      title="Asistente IA"
      description="Espacio previsto para consultar información agregada de la planta."
      icon={MessageCircleQuestion}
    />
  );
}
