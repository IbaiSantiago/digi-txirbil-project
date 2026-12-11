import { ProtectedModulePlaceholder } from "@/components/protected-module-placeholder";
import { ClipboardList } from "lucide-react";

export default function ManufacturingOrdersPage() {
  return (
    <ProtectedModulePlaceholder
      title="Órdenes de fabricación"
      description="Consulta y seguimiento de las órdenes de fabricación de TXIRBIL."
      icon={ClipboardList}
    />
  );
}
