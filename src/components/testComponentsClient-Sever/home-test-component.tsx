import ClientTestComponent from "@/components/testComponentsClient-Sever/client-test-component";
import TestComponent from "@/components/testComponentsClient-Sever/server-test-component";

export default function HomeTestComponent() {
  return (
    <div className="flex gap-4">
      <ClientTestComponent>
        <TestComponent />
      </ClientTestComponent>
    </div>
  );
}
