
import { Container, Row, Col, Card } from "react-bootstrap";
import { useCart } from "../context/CartContext";

function Cart() {

    const {
        cartItems,
        cartCount,
        cartTotal,
        removeFromCart,
        updateQuantity
    } = useCart();

    return (
        <Container className="py-5">

            <h2 className="mb-4">Shopping Cart</h2>

            {cartItems.length === 0 ? (

                <div className="text-center py-5">
                    <h4>Your cart is empty!</h4>
                    <p>Add some products to your cart.</p>
                    <a href="/collection" className="btn btn-dark mt-3">
                        Continue Shopping
                    </a>
                </div>

            ) : (

                <Row>
                    <Col lg={8}>
                        {cartItems.map((item) => (
                            <Card className="mb-3 p-3" key={item.id}>
                                <Row className="align-items-center">
                                    <Col xs={4} md={3}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            style={{
                                                width: "100%",
                                                height: "120px",
                                                objectFit: "contain"
                                            }}
                                        />
                                    </Col>

                                    <Col xs={8} md={5}>

                                        <h5>{item.name}</h5>

                                        <p className="mb-2">
                                            ₹{item.price}
                                        </p>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            Remove
                                        </button>

                                    </Col>

                                    <Col md={4} className="mt-3 mt-md-0">

                                        <div className="d-flex align-items-center gap-3">

                                            <button
                                                className="btn btn-outline-dark"
                                                disabled={item.quantity <= 1}
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.quantity - 1
                                                    )
                                                }
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                className="btn btn-outline-dark"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        <p className="mt-2 mb-0 fw-bold">
                                            ₹{Number(item.price) * item.quantity}
                                        </p>

                                    </Col>

                                </Row>

                            </Card>

                        ))}

                    </Col>


                    {/* ORDER SUMMARY */}

                    <Col lg={4}>

                        <Card className="p-4">

                            <h4 className="mb-4">Order Summary</h4>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Total Items</span>
                                <span>{cartCount}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal</span>
                                <span>₹{cartTotal}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between fw-bold fs-5">
                                <span>Total</span>
                                <span>₹{cartTotal}</span>
                            </div>

                            <button
                                className="btn btn-dark w-100 mt-4"
                                onClick={() => alert("Checkout coming soon!")}
                            >
                                Proceed to Checkout
                            </button>

                        </Card>

                    </Col>

                </Row>

            )}

        </Container>
    );
}

export default Cart;
