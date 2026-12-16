/**
 * TreeView — hierarchical list with keyboard navigation, selection and
 * expand/collapse (Ark UI tree-view). Data comes from a tree collection.
 *
 * Usage (assembled — renders the whole collection):
 *   const collection = createTreeCollection<Node>({
 *     nodeToValue: (n) => n.id,
 *     nodeToString: (n) => n.name,
 *     rootNode: { id: "ROOT", name: "", children: [...] },
 *   });
 *   <TreeView collection={collection}>
 *     <TreeViewTree>
 *       <TreeViewNodes />
 *     </TreeViewTree>
 *   </TreeView>
 *
 *   // Custom icons per node:
 *   <TreeViewNodes icon={(node, state) => state.isBranch ? <FolderIcon /> : <FileIcon />} />
 *
 * Or compose the parts (NodeProvider → Branch/Item) yourself for full control.
 */
import {
  TreeView as TreeViewPrimitive,
  type TreeViewNodeState,
  type TreeViewRootProps,
  type TreeViewRootProviderProps,
  useTreeViewContext,
} from "@ark-ui/solid/tree-view";
import ChevronRightIcon from "lucide-solid/icons/chevron-right";
import { type ComponentProps, For, type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const rootClass = "flex w-full flex-col gap-2 text-sm";

function TreeView<T>(props: TreeViewRootProps<T>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.Root
      data-slot="tree-view"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useTreeView()` to drive it from outside. */
function TreeViewRootProvider<T>(props: TreeViewRootProviderProps<T>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.RootProvider
      data-slot="tree-view"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function TreeViewLabel(props: ComponentProps<typeof TreeViewPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.Label
      data-slot="tree-view-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...rest}
    />
  );
}

function TreeViewTree(props: ComponentProps<typeof TreeViewPrimitive.Tree>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.Tree
      data-slot="tree-view-tree"
      class={cn("flex flex-col outline-none", local.class)}
      {...rest}
    />
  );
}

// Rows indent by depth: Ark exposes --depth (1-based) on Item / BranchControl.
const rowClass = [
  "relative flex w-full cursor-pointer items-center gap-2 rounded-md py-1.5 pr-2 select-none",
  "pl-[calc((var(--depth)-1)*1rem+0.5rem)]",
  "text-foreground outline-none transition-colors",
  "hover:bg-muted data-selected:bg-muted data-selected:font-medium",
  "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:text-muted-foreground",
];

function TreeViewBranch(props: ComponentProps<typeof TreeViewPrimitive.Branch>) {
  return <TreeViewPrimitive.Branch data-slot="tree-view-branch" {...props} />;
}

function TreeViewBranchControl(
  props: ComponentProps<typeof TreeViewPrimitive.BranchControl>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.BranchControl
      data-slot="tree-view-branch-control"
      class={cn(rowClass, local.class)}
      {...rest}
    />
  );
}

function TreeViewBranchIndicator(
  props: ComponentProps<typeof TreeViewPrimitive.BranchIndicator>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <TreeViewPrimitive.BranchIndicator
      data-slot="tree-view-branch-indicator"
      class={cn(
        "flex items-center justify-center transition-transform duration-150 data-[state=open]:rotate-90",
        "[&_svg:not([class*='size-'])]:size-3.5",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? <ChevronRightIcon />}
    </TreeViewPrimitive.BranchIndicator>
  );
}

function TreeViewBranchText(props: ComponentProps<typeof TreeViewPrimitive.BranchText>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.BranchText
      data-slot="tree-view-branch-text"
      class={cn("flex min-w-0 flex-1 items-center gap-2 truncate", local.class)}
      {...rest}
    />
  );
}

function TreeViewBranchContent(
  props: ComponentProps<typeof TreeViewPrimitive.BranchContent>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.BranchContent
      data-slot="tree-view-branch-content"
      class={cn("relative overflow-hidden", local.class)}
      {...rest}
    />
  );
}

/** Vertical line marking a branch's children. */
function TreeViewBranchIndentGuide(
  props: ComponentProps<typeof TreeViewPrimitive.BranchIndentGuide>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.BranchIndentGuide
      data-slot="tree-view-branch-indent-guide"
      class={cn(
        "absolute inset-y-0 z-10 w-px bg-border",
        "left-[calc((var(--depth)-1)*1rem+1rem)]",
        local.class,
      )}
      {...rest}
    />
  );
}

function TreeViewItem(props: ComponentProps<typeof TreeViewPrimitive.Item>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.Item
      data-slot="tree-view-item"
      class={cn(
        rowClass,
        // Leaves line up with branch text (past the chevron).
        "pl-[calc((var(--depth)-1)*1rem+0.5rem+1.375rem)]",
        local.class,
      )}
      {...rest}
    />
  );
}

function TreeViewItemText(props: ComponentProps<typeof TreeViewPrimitive.ItemText>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <TreeViewPrimitive.ItemText
      data-slot="tree-view-item-text"
      class={cn("flex min-w-0 flex-1 items-center gap-2 truncate", local.class)}
      {...rest}
    />
  );
}

// ─── Assembled renderer ───────────────────────────────────────────────────────

interface TreeViewNodesProps<T> {
  /** Optional icon per node, shown before its label. */
  icon?: (node: T, state: TreeViewNodeState) => JSX.Element;
}

/** Renders every node in the root's collection, recursively. */
function TreeViewNodes<T>(props: TreeViewNodesProps<T>) {
  const tree = useTreeViewContext();
  const root = () => tree().collection.rootNode as T;
  return (
    <For each={tree().collection.getNodeChildren(root()) as T[]}>
      {(node, index) => (
        <TreeViewNode node={node} indexPath={[index()]} icon={props.icon} />
      )}
    </For>
  );
}

interface TreeViewNodeProps<T> extends TreeViewNodesProps<T> {
  /** The node to render, from the tree's collection. */
  node: T;
  /** Where the node sits: its index at each level, from the root down. */
  indexPath: number[];
}

function TreeViewNode<T>(props: TreeViewNodeProps<T>) {
  const tree = useTreeViewContext();
  const label = () => tree().collection.stringifyNode(props.node);
  const children = () => tree().collection.getNodeChildren(props.node) as T[];

  return (
    <TreeViewPrimitive.NodeProvider node={props.node} indexPath={props.indexPath}>
      <TreeViewPrimitive.NodeContext>
        {(state) =>
          state().isBranch ? (
            <TreeViewBranch>
              <TreeViewBranchControl>
                <TreeViewBranchIndicator />
                <TreeViewBranchText>
                  {props.icon?.(props.node, state())}
                  {label()}
                </TreeViewBranchText>
              </TreeViewBranchControl>
              <TreeViewBranchContent>
                <TreeViewBranchIndentGuide />
                <For each={children()}>
                  {(child, index) => (
                    <TreeViewNode
                      node={child}
                      indexPath={[...props.indexPath, index()]}
                      icon={props.icon}
                    />
                  )}
                </For>
              </TreeViewBranchContent>
            </TreeViewBranch>
          ) : (
            <TreeViewItem>
              <TreeViewItemText>
                {props.icon?.(props.node, state())}
                {label()}
              </TreeViewItemText>
            </TreeViewItem>
          )
        }
      </TreeViewPrimitive.NodeContext>
    </TreeViewPrimitive.NodeProvider>
  );
}

const TreeViewNodeProvider = TreeViewPrimitive.NodeProvider;
const TreeViewNodeContext = TreeViewPrimitive.NodeContext;
const TreeViewBranchTrigger = TreeViewPrimitive.BranchTrigger;
const TreeViewItemIndicator = TreeViewPrimitive.ItemIndicator;
const TreeViewContext = TreeViewPrimitive.Context;

export {
  TreeView,
  TreeViewRootProvider,
  TreeViewLabel,
  TreeViewTree,
  TreeViewNodes,
  TreeViewNode,
  TreeViewNodeProvider,
  TreeViewNodeContext,
  TreeViewBranch,
  TreeViewBranchControl,
  TreeViewBranchTrigger,
  TreeViewBranchIndicator,
  TreeViewBranchText,
  TreeViewBranchContent,
  TreeViewBranchIndentGuide,
  TreeViewItem,
  TreeViewItemText,
  TreeViewItemIndicator,
  TreeViewContext,
};
export type { TreeViewNodesProps, TreeViewNodeProps };
export {
  createTreeCollection,
  createFileTreeCollection,
  useTreeView,
  useTreeViewContext,
  useTreeViewNodeContext,
} from "@ark-ui/solid/tree-view";
