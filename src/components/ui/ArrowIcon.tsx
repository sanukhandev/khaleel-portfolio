import { Show } from "@zaakiyjs/core";

export interface ArrowIconProps {
  readonly variant?: "dark" | "light" | "muted";
  readonly direction?: "forward" | "backward";
  readonly size?: "sm" | "md" | "lg";
}

export function ArrowIcon(props: ArrowIconProps) {
  const variant = props.variant ?? "dark";
  const backward = props.direction === "backward";
  const size = props.size ?? "md";

  return (
    <span
      class={
        backward
          ? size === "sm"
            ? "kp-arrow kp-arrow--back kp-arrow--sm"
            : "kp-arrow kp-arrow--back"
          : size === "lg"
            ? "kp-arrow kp-arrow--fwd kp-arrow--lg"
            : "kp-arrow kp-arrow--fwd"
      }
      aria-hidden="true"
    >
      <Show when={variant === "light"}>
        <img src="/assets/icons/arrow-right-light.svg" alt="" width={24} height={24} />
      </Show>
      <Show when={variant === "muted"}>
        <img src="/assets/icons/arrow-right-muted.svg" alt="" width={24} height={24} />
      </Show>
      <Show when={variant === "dark"}>
        <img src="/assets/icons/arrow-right-dark.svg" alt="" width={24} height={24} />
      </Show>
    </span>
  );
}
