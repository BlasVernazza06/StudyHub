import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@/components/ui/breadcrumb"
  import { SlashIcon } from "lucide-react"
  import { deslugify } from "@/hooks/slungify"
  
  export default function NavLinksPages({
    workspace,
  }: {
    workspace: string
  }) {
    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard" className="text-xl">Home</BreadcrumbLink>
          </BreadcrumbItem>
  
          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>
  
          <BreadcrumbItem>
            <BreadcrumbLink className="text-xl">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
  
          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>
  
          <BreadcrumbItem>
            <BreadcrumbPage>
              <p className="text-xl">{workspace ? deslugify(workspace) : "Cargando..."}</p>
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
  }
  