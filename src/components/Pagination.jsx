export default function Pagination({ pageInfo, onPageChange }) {
  if (!pageInfo) {
    return null;
  }

  return (
    <div className="pagination">
      <button type="button" disabled={pageInfo.first} onClick={() => onPageChange(pageInfo.pageNumber - 1)}>
        Previous
      </button>
      <span>
        Page {pageInfo.pageNumber + 1} of {Math.max(pageInfo.totalPages, 1)}
      </span>
      <button type="button" disabled={pageInfo.last} onClick={() => onPageChange(pageInfo.pageNumber + 1)}>
        Next
      </button>
    </div>
  );
}
