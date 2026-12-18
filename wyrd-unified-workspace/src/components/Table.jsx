
import EmptyState from './EmptyState';

export default function Table({
  columns,
  rows = [],
  emptyMessage = 'No records found.',
  caption,
}) {
  if (!rows.length) {
    return (
      <EmptyState
        title="Nothing to show"
        description={emptyMessage}
      />
    );
  }

  return (
    <div className="table-wrapper">
      <table className="ui-table" aria-label={caption}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render
                    ? column.render(row)
                    : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
