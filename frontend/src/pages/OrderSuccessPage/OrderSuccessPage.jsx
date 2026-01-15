/**
 * Order Success Page
 * Order confirmation success page
 */

import { useLocation } from 'react-router-dom';
import OrderConfirmation from '../../components/OrderConfirmation/OrderConfirmation';
import styles from './OrderSuccessPage.module.css';

const OrderSuccessPage = () => {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className={styles.page}>
      <OrderConfirmation order={order} />
    </div>
  );
};

export default OrderSuccessPage;
