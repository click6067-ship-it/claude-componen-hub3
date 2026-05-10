interface PropDefinition {
  name: string;
  type: string;
  default?: string;
  description: string;
}

interface PropsTableProps {
  data: PropDefinition[];
}

export function PropsTable({ data }: PropsTableProps) {
  return (
    <div className="overflow-x-auto mb-10 rounded-xl border border-border-primary">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-border-primary bg-bg-secondary">
            <th className="px-5 py-3 text-left text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
              Prop
            </th>
            <th className="px-5 py-3 text-left text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
              Type
            </th>
            <th className="px-5 py-3 text-left text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
              Default
            </th>
            <th className="px-5 py-3 text-left text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((prop, index) => (
            <tr key={index} className="border-b border-border-primary last:border-b-0 hover:bg-bg-hover transition-colors">
              <td className="px-5 py-3.5">
                <code className="text-[13px] px-2 py-0.5 rounded-md bg-brand-primary/8 text-brand-primary font-mono font-medium">
                  {prop.name}
                </code>
              </td>
              <td className="px-5 py-3.5">
                <code className="text-[13px] text-text-secondary font-mono">
                  {prop.type}
                </code>
              </td>
              <td className="px-5 py-3.5">
                {prop.default ? (
                  <code className="text-[13px] text-text-tertiary font-mono">
                    {prop.default}
                  </code>
                ) : (
                  <span className="text-text-disabled">—</span>
                )}
              </td>
              <td className="px-5 py-3.5 text-sm text-text-secondary">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
