/**
 * Observation Modal Component
 * Modal dialog for adding custom observations to products
 */

import { useState, useEffect } from 'react';
import { UI_CONSTANTS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';
import styles from './ObservationModal.module.css';

const ObservationModal = ({ product, isOpen, onConfirm, onCancel }) => {
  const [observations, setObservations] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setObservations('');
      setQuantity(1);
    }
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleObservationChange = (e) => {
    const value = e.target.value;
    if (value.length <= UI_CONSTANTS.MAX_OBSERVATION_LENGTH) {
      setObservations(value);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (
      newQuantity >= UI_CONSTANTS.MIN_QUANTITY &&
      newQuantity <= UI_CONSTANTS.MAX_QUANTITY
    ) {
      setQuantity(newQuantity);
    }
  };

  const handleConfirm = () => {
    onConfirm(product, quantity, observations);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  const subtotal = product.price * quantity;

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onCancel}>
          ×
        </button>

        <div className={styles.header}>
          <h2 className={styles.title}>{product.name}</h2>
          <p className={styles.price}>{formatCurrency(product.price)}</p>
        </div>

        <div className={styles.content}>
          <div className={styles.quantitySection}>
            <label className={styles.label}>Quantidade:</label>
            <div className={styles.quantityControls}>
              <button
                className={styles.quantityButton}
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= UI_CONSTANTS.MIN_QUANTITY}
              >
                −
              </button>
              <span className={styles.quantityValue}>{quantity}</span>
              <button
                className={styles.quantityButton}
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= UI_CONSTANTS.MAX_QUANTITY}
              >
                +
              </button>
            </div>
          </div>

          <div className={styles.observationSection}>
            <label className={styles.label} htmlFor="observations">
              Observações (opcional):
            </label>
            <textarea
              id="observations"
              className={styles.textarea}
              placeholder="Ex: Sem açúcar, bem quente, etc."
              value={observations}
              onChange={handleObservationChange}
              rows={4}
              maxLength={UI_CONSTANTS.MAX_OBSERVATION_LENGTH}
            />
            <div className={styles.charCount}>
              {observations.length}/{UI_CONSTANTS.MAX_OBSERVATION_LENGTH}
            </div>
          </div>

          <div className={styles.subtotalSection}>
            <span className={styles.subtotalLabel}>Subtotal:</span>
            <span className={styles.subtotalValue}>
              {formatCurrency(subtotal)}
            </span>
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.cancelButton} onClick={onCancel}>
            Cancelar
          </button>
          <button className={styles.confirmButton} onClick={handleConfirm}>
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
};

export default ObservationModal;
