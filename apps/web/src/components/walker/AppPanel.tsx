import { Panel, PanelContent, PanelInput } from "walker-react-panel";

export function AppPanel() {
  return (
    <Panel
      context={{
        flows: [],
        baseUrl: import.meta.env.WALK_API || "http://localhost:6767",
      }}
    >
      <PanelContent>
        <PanelInput />
      </PanelContent>
    </Panel>
  );
}
