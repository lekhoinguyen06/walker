import { Input } from "@/components/ui/input";
import { DemoWrapper } from "./shared/DemoWrapper";

export function InputDemo() {
  return (
    <DemoWrapper>
      <Input placeholder="Enter text" className="w-full max-w-64" />
    </DemoWrapper>
  );
}
