import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CreditCard, Bot } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6">
      <div className="grid gap-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings, integrations, and connections.
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Payment Gateway</CardTitle>
            <CardDescription>
              Connect your Stripe account to process payments automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Stripe</p>
                <p className="text-sm text-muted-foreground">
                  Not connected
                </p>
              </div>
              <Button>Connect Stripe</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Marketplace Connections</CardTitle>
            <CardDescription>
              Automate product listings on external marketplaces.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                 <Bot className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">ChatTool Hub</p>
                <p className="text-sm text-muted-foreground">
                  Connect to sync products.
                </p>
              </div>
              <Button variant="secondary">Connect</Button>
            </div>
            <div className="flex items-center gap-4 rounded-lg border p-4">
               <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                 <Bot className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">API Market</p>
                 <p className="text-sm text-muted-foreground">
                  Connect to sync products.
                </p>
              </div>
              <Button variant="secondary">Connect</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
