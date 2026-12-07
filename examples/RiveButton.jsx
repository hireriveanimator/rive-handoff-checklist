// Minimal React integration when the contract is clear.
// Three agreed names: "Button SM", "isHover", "success".
//
// Note: this example uses state machine inputs. For new files, Rive recommends
// Data Binding (View Models) instead. Agree on one approach (checklist item 4).
import {
  useRive,
  useStateMachineInput,
  Layout,
  Fit,
  Alignment,
} from "@rive-app/react-canvas";

const STATE_MACHINE = "Button SM";

export default function RiveButton({ onClick }) {
  const { rive, RiveComponent } = useRive({
    src: "/animations/button.riv",
    stateMachines: STATE_MACHINE,
    autoplay: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
  });

  const isHover = useStateMachineInput(rive, STATE_MACHINE, "isHover");
  const success = useStateMachineInput(rive, STATE_MACHINE, "success");

  return (
    <RiveComponent
      style={{ width: 240, height: 80, cursor: "pointer" }}
      onMouseEnter={() => isHover && (isHover.value = true)}
      onMouseLeave={() => isHover && (isHover.value = false)}
      onClick={() => {
        success && success.fire();
        onClick?.();
      }}
    />
  );
}
