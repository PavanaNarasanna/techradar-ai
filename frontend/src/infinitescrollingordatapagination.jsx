import { useState, useEffect } from 'react';

function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchMoreData = async () => {
    setLoading(true);
    const res = await fetch(`/api/items?page=${page}&limit=20`);
    const newItems = await res.json();
    setItems((prev) => [...prev, ...newItems]);
    setLoading(false);
  };

  useEffect(() => {
    fetchMoreData();
  }, [page]);

  // Trigger next page when scrolling near bottom
  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (scrollHeight - scrollTop <= clientHeight + 50 && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div onScroll={handleScroll} style={{ height: '500px', overflowY: 'auto' }}>
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
      {loading && <div>Loading more...</div>}
    </div>
  );
}