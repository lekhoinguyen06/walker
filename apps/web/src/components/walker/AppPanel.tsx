import "walker-react-panel/index.css";

import {
  Panel,
  PanelContent,
  PanelInput,
  PanelToastProvider,
} from "walker-react-panel";

export function AppPanel() {
  return (
    <PanelToastProvider>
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
    </PanelToastProvider>
  );
}
