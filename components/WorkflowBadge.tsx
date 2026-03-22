import { WorkflowStatus, workflowStatusColors, workflowStatusLabels } from "@/lib/data";

export default function WorkflowBadge({ status }: { status: WorkflowStatus }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${workflowStatusColors[status]}`}>
      {workflowStatusLabels[status]}
    </span>
  );
}
