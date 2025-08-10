import type { Column } from "./ITable";

type ColumnsContextMenuProps<T> = {
  menuOpen: boolean;
  options: Column<T>[];
  visibleColumns: (string | number | symbol)[];
  setVisibleColumns?: Function;
};

export function ColumnsContextMenu<T>(props: Readonly<ColumnsContextMenuProps<T>>) {
  const { menuOpen, options, visibleColumns, setVisibleColumns } = props;
  const handleSelectedColumnsChanged = (col: Column<T>) => {
    if (!setVisibleColumns) return;
    setVisibleColumns((cols:(string | number | symbol)[]) => (cols.includes(col.key) ? cols.filter((k) => k !== col.key) : [...cols, col.key]));
  };

  if (menuOpen) {
    return (
      <div className="absolute right-0 mt-2 bg-white border rounded shadow-lg z-10">
        {options.map((col) => (
          <label key={String(col.key)} className="flex items-center px-3 py-1 cursor-pointer">
            <input
              type="checkbox"
              checked={visibleColumns.includes(col.key)}
              onChange={() => handleSelectedColumnsChanged(col)}
            />
            <span className="ml-2 text-sm">{col.label}</span>
          </label>
        ))}
      </div>
    );
  }
  return <div></div>;
}
