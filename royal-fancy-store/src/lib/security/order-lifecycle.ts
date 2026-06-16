import { adminOrderStatuses, orderStatuses } from "@/lib/constants";
import { OrderStatus } from "@/lib/types";

const lifecycleRank = new Map<OrderStatus, number>([
  ["Pending Payment", 0],
  ["Verification Pending", 1],
  ["Paid", 2],
  ["Processing", 3],
  ["Shipped", 4],
  ["Delivered", 5],
  ["Cancelled", 99],
  ["Payment Failed", 99],
  ["Refunded", 99]
]);

export function isKnownOrderStatus(status: string): status is OrderStatus {
  return adminOrderStatuses.includes(status as OrderStatus);
}

export function isForwardLifecycleMove(current: OrderStatus, next: OrderStatus) {
  if (!orderStatuses.includes(current as any)) return true;
  if (!orderStatuses.includes(next as any)) return true;
  return (lifecycleRank.get(next) || 0) >= (lifecycleRank.get(current) || 0);
}
