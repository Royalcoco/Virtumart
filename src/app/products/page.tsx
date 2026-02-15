import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ProductsTable } from '@/components/products/products-table';
import Link from 'next/link';

export default function ProductsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Products</CardTitle>
          <CardDescription>
            Manage your virtual chat products.
          </CardDescription>
        </div>
        <Link href="/marketing" passHref>
          <Button size="sm" className="gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              New Product
            </span>
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <ProductsTable />
      </CardContent>
    </Card>
  );
}
