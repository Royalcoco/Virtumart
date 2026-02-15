import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MarketingForm } from '@/components/marketing/marketing-form';

export default function MarketingPage() {
  return (
    <div className="grid flex-1 items-start gap-4">
      <Card>
        <CardHeader>
          <CardTitle>AI Marketing Assistant</CardTitle>
          <CardDescription>
            Generate compelling marketing copy for your new virtual chat product.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MarketingForm />
        </CardContent>
      </Card>
    </div>
  );
}
