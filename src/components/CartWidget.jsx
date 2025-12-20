import styles from "./CartWidget.module.css";

function CartWidget() {
  return (
    <div className={styles.cart}>
      <span className={styles.icon}>🛒</span>
      <span className={styles.count}>0</span>
    </div>
  );
}

export default CartWidget;
