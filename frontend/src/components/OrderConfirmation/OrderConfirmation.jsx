/**
 * Order Confirmation Component
 * Success message displayed after order placement
 */

import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import styles from './OrderConfirmation.module.css';

const OrderConfirmation = ({ order }) => {
  const navigate = useNavigate();

  const handleReturnToMenu = () => {
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>✅</div>
        <h1 className={styles.title}>Pedido Realizado com Sucesso!</h1>
        <p className={styles.message}>
          Seu pedido foi recebido e está sendo preparado.
        </p>

        {order && (
          <div className={styles.orderDetails}>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Número do Pedido:</span>
              <span className={styles.detailValue}>{order.orderNumber}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Total:</span>
              <span className={styles.detailValue}>
                {formatCurrency(order.totalAmount)}
              </span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Status:</span>
              <span className={styles.statusBadge}>
                {order.status === 'pending' ? 'Pendente' : order.status}
              </span>
            </div>
          </div>
        )}

        <button className={styles.returnButton} onClick={handleReturnToMenu}>
          Voltar ao Cardápio
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
