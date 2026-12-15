/** The command that adds one component from this site's registry. */
import { InstallCommand as Command } from "@solidui/site/install-command";

import { registryUrl } from "@/docs/registry";

export function InstallCommand(props: { name: string; class?: string }) {
  return <Command url={`${registryUrl()}/${props.name}.json`} class={props.class} />;
}
