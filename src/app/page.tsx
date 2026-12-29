import { Alert } from "@/app/components/ui/Alert";
import { Button } from "@/app/components/ui/button";
import Counter from "@/app/components/ui/Counter";
import { Input } from "@/app/components/ui/Input";
import { Spinner } from "@/app/components/ui/Spinner";

export default function Home() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">
        Welcome to My Next.js Application
      </h1>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">My UI Components</h2>
        <Input label="Email" type="email" />
        <Button>Submit</Button>
        <Alert variant="success">Registration successful!</Alert>
        <Spinner />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Interactive Counter</h2>
        <Counter />
      </section>
    </div>
  );
}