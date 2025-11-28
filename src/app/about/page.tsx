import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function About() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">About</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>About This App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            This is a dummy Next.js 14 application configured to use Babel
            instead of SWC for compilation.
          </p>
          <p>
            All pages are statically generated at build time, making this
            a fully static site.
          </p>
        </CardContent>
      </Card>

      <Button asChild>
        <Link href="/">Back to Home</Link>
      </Button>
    </main>
  );
}
