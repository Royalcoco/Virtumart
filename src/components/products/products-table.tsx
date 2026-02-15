import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const products = [
    { name: 'Companion AI', status: 'Active', price: '$49/mo', totalSales: 250 },
    { name: 'SupportBot Pro', status: 'Active', price: '$99/mo', totalSales: 150 },
    { name: 'Sales Assistant', status: 'Draft', price: '$29/mo', totalSales: 0 },
    { name: 'EduChat Tutor', status: 'Active', price: '$19/mo', totalSales: 500 },
    { name: 'HealthPal', status: 'Archived', price: '$79/mo', totalSales: 75 },
];

export function ProductsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Total Sales</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.name}>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>
              <Badge variant={product.status === 'Active' ? 'default' : 'secondary'}>
                {product.status}
              </Badge>
            </TableCell>
            <TableCell>{product.price}</TableCell>
            <TableCell>{product.totalSales.toLocaleString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
