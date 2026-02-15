import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const orders = [
    { orderId: 'ORD001', customer: 'Liam Johnson', date: '2023-11-23', status: 'Fulfilled', total: '$250.00' },
    { orderId: 'ORD002', customer: 'Olivia Smith', date: '2023-10-18', status: 'Fulfilled', total: '$150.00' },
    { orderId: 'ORD003', customer: 'Noah Williams', date: '2023-11-05', status: 'Processing', total: '$350.00' },
    { orderId: 'ORD004', customer: 'Emma Brown', date: '2023-10-28', status: 'Fulfilled', total: '$450.00' },
    { orderId: 'ORD005', customer: 'Ava Jones', date: '2023-11-12', status: 'Cancelled', total: '$550.00' },
];

const getStatusVariant = (status: string) => {
    switch (status) {
        case 'Fulfilled':
            return 'default';
        case 'Processing':
            return 'secondary';
        case 'Cancelled':
            return 'destructive';
        default:
            return 'outline';
    }
}

export function OrdersTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.orderId}>
            <TableCell className="font-medium">{order.orderId}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.date}</TableCell>
            <TableCell>
              <Badge variant={getStatusVariant(order.status) as any}>
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">{order.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
