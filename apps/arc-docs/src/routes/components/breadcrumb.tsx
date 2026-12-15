import { createFileRoute, Link } from "@tanstack/solid-router";
import FolderIcon from "lucide-solid/icons/folder";
import SlashIcon from "lucide-solid/icons/slash";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/breadcrumb")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="breadcrumb">
      <Example fill title="Basic">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/" {...p()} />}>
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/components" {...p()} />}>
                Components
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Example>

      <Example
        fill
        title="Custom separator"
        description="Pass children to BreadcrumbSeparator to override the chevron."
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/" {...p()} />}>
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/docs" {...p()} />}>
                Docs
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Installation</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Example>

      <Example
        fill
        title="Dropdown"
        description="Compose a BreadcrumbItem with DropdownMenu for in-place navigation."
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/" {...p()} />}>
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu positioning={{ placement: "bottom-start" }}>
                <DropdownMenuTrigger class="flex items-center gap-1 hover:text-foreground">
                  Components
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem value="combobox">Combobox</DropdownMenuItem>
                  <DropdownMenuItem value="command">Command</DropdownMenuItem>
                  <DropdownMenuItem value="dropdown-menu">Dropdown Menu</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Example>

      <Example
        fill
        title="Collapsed"
        description="Use BreadcrumbEllipsis for long paths; often paired with a dropdown."
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/" {...p()} />}>
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu positioning={{ placement: "bottom-start" }}>
                <DropdownMenuTrigger>
                  <BreadcrumbEllipsis />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem value="documentation">
                    <FolderIcon /> Documentation
                  </DropdownMenuItem>
                  <DropdownMenuItem value="components">
                    <FolderIcon /> Components
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <a href="/components" {...p()} />}>
                Components
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Example>

      <Example
        fill
        title="Router link"
        description="Use asChild to render the TanStack Router Link directly."
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild={(p) => <Link to="/components" {...p()} />}>
                Components
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                asChild={(p) => <Link to="/components/breadcrumb" {...p()} />}
              >
                Breadcrumb
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Example>
    </PreviewPage>
  );
}
