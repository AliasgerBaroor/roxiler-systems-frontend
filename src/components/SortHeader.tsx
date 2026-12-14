import { Sort } from '../types';

interface Props {
  label: string;
  field: string;
  sort: Sort;
  onSort: (sort: Sort) => void;
}

export default function SortHeader({ label, field, sort, onSort }: Props) {
  const active = sort.by === field;
  const arrow = active ? (sort.order === 'asc' ? ' ▲' : ' ▼') : '';

  function handleClick() {
    const order = active && sort.order === 'asc' ? 'desc' : 'asc';
    onSort({ by: field, order });
  }

  return (
    <th className="sortable" onClick={handleClick}>
      {label}
      {arrow}
    </th>
  );
}
