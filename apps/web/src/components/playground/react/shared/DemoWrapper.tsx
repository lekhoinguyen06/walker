export function DemoWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-[50vh] border rounded-[16px] flex justify-center items-center p-8">
      {children}
    </div>
  );
}
