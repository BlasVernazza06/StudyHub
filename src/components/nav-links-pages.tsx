import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SlashIcon } from "lucide-react";
import { deslugify } from "@/hooks/slungify";

export default async function NavLinksPages({
  workspace,
}: {
  workspace: { name: string };
}) {
  return (
    <Breadcrumb>
      <BreadcrumbList className="flex items-start flex-col gap-1">
        <div className="flex items-center text-xl gap-2">
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Home</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>

          <BreadcrumbItem>
            <BreadcrumbLink>Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          
          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>
        </div>

        {/* Último ítem: debajo y más grande */}
        <BreadcrumbItem>
          <BreadcrumbPage>
            <p className="text-4xl font-semibold mt-1">
              {workspace ? workspace.name : "Cargando..."}
            </p>
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
