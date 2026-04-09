import TransactionRow from "./TransactionRow";
import EmptyState from "./EmptyState";
import { ReceiptText } from "lucide-react";

export default function TransactionList({ transactions, onEdit, onDelete, onAdd }) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={ReceiptText}
        message="No records yet"
        actionLabel="Add Transaction"
        onAction={onAdd}
      />
    );
  }

  return (
    <div className="space-y-1">
      {transactions.map((t, index) => (
        <TransactionRow
          key={t.id}
          transaction={t}
          isLatest={index === 0}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
