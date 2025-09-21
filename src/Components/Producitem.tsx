
type Props = {
  name: string;
  price: number;
  quantity: number;
  image: string;
  description: string;
  inStock: boolean;
};

export default function ProductItem({ name, price, quantity, image, description, inStock }: Props) {
  return (
    <div className="product-item">
      <img src={image} alt={name} />
      <div className="product-info">
        <h3>{name}</h3>
        <p className="desc">{description}</p>
        <div className="quantity">
          Số lượng: <input type="number" min={1} defaultValue={quantity} />
        </div>
        <button
          className={`price-button ${inStock ? "in-stock" : "out-stock"}`}
          disabled={!inStock}
        >
          {inStock ? `Thêm (${price} USD)` : "Hết hàng"}
        </button>
      </div>
    </div>
  );
}