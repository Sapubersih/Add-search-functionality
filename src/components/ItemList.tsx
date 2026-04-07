type Props = {
  items: { id: number; name: string }[];
};

const ItemList = ({ items }: Props) => {
  if (items.length === 0) {
    return <p>No results found</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};

export default ItemList;
