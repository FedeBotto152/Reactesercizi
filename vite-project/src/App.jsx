import Color from "./Color";

function Colors({ items }) {
  return (
    <ul>
      {items.map((color) => (
        <Color key={color.id} name={color.name} />
      ))}
    </ul>
  );
}

export default Colors;