import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Next.js 14 Dummy App</h1>
      <p className="text-muted-foreground mb-8">
        A static Next.js 14 app using Babel and shadcn/ui
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Static Pages</CardTitle>
            <CardDescription>All pages are statically generated</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">This app uses static generation for all pages.</p>
            <Button asChild>
              <Link href="/about">About Page</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Babel Compiler</CardTitle>
            <CardDescription>Using Babel instead of SWC</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This app is configured to use Babel via .babelrc</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>shadcn/ui</CardTitle>
            <CardDescription>Beautiful components</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
            <CardDescription>What&apos;s included</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1">
              <li>Next.js 14</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>shadcn/ui</li>
              <li>Babel</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
