import { createFileRoute } from "@tanstack/solid-router";
import FileIcon from "lucide-solid/icons/file";
import FolderIcon from "lucide-solid/icons/folder";
import FolderOpenIcon from "lucide-solid/icons/folder-open";

import {
  createTreeCollection,
  TreeView,
  TreeViewLabel,
  TreeViewNodes,
  TreeViewTree,
} from "@/components/ui/tree-view";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/tree-view")({
  component: RouteComponent,
});

interface Node {
  id: string;
  name: string;
  children?: Node[];
}

const collection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: "ROOT",
    name: "",
    children: [
      {
        id: "src",
        name: "src",
        children: [
          {
            id: "src/components",
            name: "components",
            children: [
              { id: "src/components/button.tsx", name: "button.tsx" },
              { id: "src/components/dialog.tsx", name: "dialog.tsx" },
            ],
          },
          { id: "src/app.tsx", name: "app.tsx" },
          { id: "src/index.tsx", name: "index.tsx" },
        ],
      },
      {
        id: "public",
        name: "public",
        children: [{ id: "public/favicon.png", name: "favicon.png" }],
      },
      { id: "package.json", name: "package.json" },
      { id: "README.md", name: "README.md" },
    ],
  },
});

function RouteComponent() {
  return (
    <PreviewPage name="tree-view">
      <Example title="Basic" class="w-full max-w-xs">
        <TreeView collection={collection} defaultExpandedValue={["src"]}>
          <TreeViewLabel>Files</TreeViewLabel>
          <TreeViewTree>
            <TreeViewNodes />
          </TreeViewTree>
        </TreeView>
      </Example>

      <Example title="With icons" class="w-full max-w-xs">
        <TreeView
          collection={collection}
          defaultExpandedValue={["src", "src/components"]}
        >
          <TreeViewTree>
            <TreeViewNodes<Node>
              icon={(_, state) =>
                state.isBranch ? (
                  state.expanded ? (
                    <FolderOpenIcon />
                  ) : (
                    <FolderIcon />
                  )
                ) : (
                  <FileIcon />
                )
              }
            />
          </TreeViewTree>
        </TreeView>
      </Example>

      <Example title="Multiple selection" class="w-full max-w-xs">
        <TreeView
          collection={collection}
          selectionMode="multiple"
          defaultExpandedValue={["src"]}
        >
          <TreeViewTree>
            <TreeViewNodes />
          </TreeViewTree>
        </TreeView>
      </Example>
    </PreviewPage>
  );
}
